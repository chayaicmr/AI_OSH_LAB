#!/usr/bin/env python
"""
SafeWork AI Knowledge Base Builder (Indian OSHWC Code + Central & State Rules)
------------------------------------------------------------------------------
Scans all statutory PDFs in ../national_laws, cleans gazette headers, filters
legacy KrutiDev-encoded non-English pages, applies OCR cache/fallback for
scanned state gazettes (e.g. Bihar, Punjab), chunks with sentence-boundary
awareness, generates normalized 384-d 'all-MiniLM-L6-v2' embeddings, and writes
a compact 'knowledge.js' payload for client-side Hybrid RAG.
"""

import json
import os
import re
import subprocess
import sys

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass


def install_and_import(package, import_name=None):
    if import_name is None:
        import_name = package
    try:
        __import__(import_name)
    except ImportError:
        print(f"[INFO] Installing missing dependency: {package}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        __import__(import_name)


install_and_import("pypdf", "pypdf")
install_and_import("sentence-transformers", "sentence_transformers")

from pypdf import PdfReader
from sentence_transformers import SentenceTransformer

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
OSHE_DIR = os.path.dirname(BASE_DIR)
PDF_DIR = os.path.join(OSHE_DIR, "national_laws")
OUTPUT_FILE = os.path.join(BASE_DIR, "knowledge.js")
OCR_CACHE_DIR = os.environ.get("SAFEWORK_OCR_CACHE", os.path.join(BASE_DIR, "ocr_cache"))

CHUNK_SIZE = 1400
CHUNK_OVERLAP = 200

INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry", "Chandigarh",
]

EXACT_METADATA = {
    "OSHWCCODE2020.pdf": ("OSHWC Code, 2020 (Central Act No. 37 of 2020)", "Central", "Act"),
    "CENTRAL_RULES_2026.pdf": ("OSHWC (Central) Rules, 2026", "Central", "Central Rules"),
    "ANDHRA_PRADESH_STATE_RULES_UNDER_OSHWCCODE_2020.pdf": ("Andhra Pradesh OSHWC State Rules", "Andhra Pradesh", "State Rules"),
    "BIHAR_STATE_RULES_UNDER_OSHWCCODE_2020.pdf": ("Bihar OSHWC State Rules", "Bihar", "State Rules"),
    "GUJARAT_STATE_RULES_UNDER_OSHWCCODE_2020.pdf": ("Gujarat OSHWC State Rules", "Gujarat", "State Rules"),
    "OSH Rule 2026 Chhattisgarh.pdf": ("Chhattisgarh OSHWC Rules, 2026", "Chhattisgarh", "State Rules"),
    "PUNJAB_STATE_RULES_UNDER_OSHWCCODE_2020.pdf": ("Punjab OSHWC State Rules, 2026", "Punjab", "State Rules"),
    "Rajasthan Occupational Safety, Health and Working Conditions Rules, 2026.pdf": ("Rajasthan OSHWC Rules, 2026", "Rajasthan", "State Rules"),
    "UTTAR_PRADESH_STATE_RULES_UNDER_OSHWCCODE_2020.pdf": ("Uttar Pradesh OSHWC State Rules, 2026", "Uttar Pradesh", "State Rules"),
    "Renaming_DGFASLI_DGOSH.pdf": ("Gazette Notification: Renaming DGFASLI to DGOSH", "Central", "Gazette Notification"),
}

ENGLISH_LEGAL_RE = re.compile(
    r"\b(the|and|of|in|to|for|shall|rule|rules|section|sub-section|act|code|worker|workers|"
    r"factory|factories|employer|occupier|safety|health|register|licence|license|form|schedule|"
    r"appropriate|government|state|central|mines|port|establishment|building|notice|inspector)\b",
    re.I,
)
KRUTIDEV_GARBAGE_RE = re.compile(r"[¼½¾¡¢£¤¥§¨©ª«¬®¯°±²³´µ¶·¸¹º»¿À-ÿ]")
DEVANAGARI_RE = re.compile(r"[\u0900-\u097F]")


def infer_metadata(filename):
    if filename in EXACT_METADATA:
        return EXACT_METADATA[filename]

    clean_stem = re.sub(r"\.pdf$", "", filename, flags=re.I)
    clean_stem = re.sub(r"[_\.]+", " ", clean_stem).strip()
    lower = clean_stem.lower()

    for state in INDIAN_STATES:
        if state.lower() in lower:
            return (f"{state} OSHWC State Rules", state, "State Rules")

    return (clean_stem.title(), "Central", "Gazette Notification")


def clean_page_text(text):
    if not text:
        return ""
    # Remove zero-width joiners/BOM and normalize whitespace
    text = re.sub(r"[\u200b-\u200f\ufeff]", "", text)
    # Remove Devanagari script segments (keeps English text intact on bilingual pages)
    text = DEVANAGARI_RE.sub(" ", text)
    # Strip repetitive Gazette running headers
    text = re.sub(
        r"(?:PUNJAB GOVT\.?\s*GAZ\.?\s*\(EXTRA\),?\s*[A-Z]+\s*\d+,?\s*\d{4}\s*\([^)]+\)\s*\d*|PART\s+IV-A\s*\]\s*GUJARAT GOVERNMENT GAZETTE[^\n]*\d+|THE\s+(?:BIHAR|ANDHRA PRADESH|UTTAR PRADESH|RAJASTHAN)\s+GAZETTE[^\n]*)",
        " ",
        text,
        flags=re.I,
    )
    text = re.sub(r"\s+", " ", text).strip()
    return text


def is_usable_english_page(raw_text, cleaned_text):
    if len(cleaned_text) < 40:
        return False
    # Reject KrutiDev legacy-encoded Hindi pages
    garbled_hits = len(KRUTIDEV_GARBAGE_RE.findall(raw_text))
    if garbled_hits > 12 and garbled_hits / max(1, len(raw_text)) > 0.02:
        # Only keep if there is substantial English legal prose alongside
        if len(ENGLISH_LEGAL_RE.findall(cleaned_text)) < 15:
            return False
    eng_matches = len(ENGLISH_LEGAL_RE.findall(cleaned_text))
    ascii_words = len(re.findall(r"\b[A-Za-z]{3,}\b", cleaned_text))
    return eng_matches >= 3 or ascii_words >= 15


def load_ocr_cache(filename):
    stem = os.path.splitext(filename)[0]
    cache_path = os.path.join(OCR_CACHE_DIR, f"{stem}.json")
    if not os.path.exists(cache_path):
        return None
    with open(cache_path, "r", encoding="utf-8-sig") as f:
        pages = json.load(f)
    return [entry.get("text", "") for entry in sorted(pages, key=lambda x: x.get("page", 0))]


def ocr_pdf_with_rapidocr(pdf_path, filename):
    try:
        import pypdfium2 as pdfium
        from rapidocr_onnxruntime import RapidOCR
    except ImportError:
        print(f"  [WARN] {filename} appears scanned; install pypdfium2 + rapidocr-onnxruntime or provide OCR cache.")
        return []

    print(f"  [OCR] Running RapidOCR fallback on {filename}...")
    ocr = RapidOCR()
    doc = pdfium.PdfDocument(pdf_path)
    out = []
    for idx in range(len(doc)):
        bmp = doc[idx].render(scale=1.4).to_numpy()
        res, _ = ocr(bmp, use_cls=False)
        out.append(" ".join(item[1] for item in (res or [])))
    return out


def extract_chunks_from_pdf(pdf_path, filename):
    try:
        reader = PdfReader(pdf_path)
    except Exception as e:
        print(f"  [ERROR] Failed to read {filename}: {e}")
        return []

    raw_pages = [page.extract_text() or "" for page in reader.pages]
    avg_chars = sum(len(t.strip()) for t in raw_pages) / max(1, len(raw_pages))

    used_ocr = False
    if avg_chars < 150:
        cached_pages = load_ocr_cache(filename)
        if cached_pages:
            raw_pages = cached_pages
            used_ocr = True
            print(f"  [OCR-CACHE] Loaded {len(raw_pages)} OCR pages for {filename}.")
        else:
            raw_pages = ocr_pdf_with_rapidocr(pdf_path, filename)
            used_ocr = True

    usable_pages = []
    skipped_pages = 0
    for raw in raw_pages:
        cleaned = clean_page_text(raw)
        if is_usable_english_page(raw, cleaned):
            usable_pages.append(cleaned)
        else:
            skipped_pages += 1

    full_text = " ".join(usable_pages)
    full_text = re.sub(r"\s+", " ", full_text).strip()

    chunks = []
    if len(full_text) <= CHUNK_SIZE:
        if len(full_text) > 50:
            chunks.append(full_text)
    else:
        start = 0
        n = len(full_text)
        while start < n:
            end = min(n, start + CHUNK_SIZE)
            if end < n:
                # Prefer breaking at a sentence boundary near the end of the window
                window = full_text[start:end]
                split_pos = max(window.rfind(". "), window.rfind("; "))
                if split_pos > int(CHUNK_SIZE * 0.65):
                    end = start + split_pos + 1
            chunk = full_text[start:end].strip()
            if len(chunk) > 60:
                chunks.append(chunk)
            if end >= n:
                break
            start = max(start + 1, end - CHUNK_OVERLAP)

    mode_tag = "OCR" if used_ocr else "PDF"
    print(
        f"  [OK] {filename} ({mode_tag}): {len(usable_pages)}/{len(raw_pages)} usable English pages "
        f"(skipped {skipped_pages}), {len(chunks)} chunks."
    )
    return chunks


def main():
    print("=" * 68)
    print("   SafeWork AI - Indian OSHWC Statutory Knowledge Base Builder")
    print("=" * 68)
    print(f"Scanning directory: {PDF_DIR}")

    if not os.path.exists(PDF_DIR):
        print(f"[ERROR] Directory does not exist: {PDF_DIR}")
        sys.exit(1)

    pdf_files = sorted(f for f in os.listdir(PDF_DIR) if f.lower().endswith(".pdf"))
    if not pdf_files:
        print("[ERROR] No PDF files found.")
        sys.exit(1)

    print(f"Found {len(pdf_files)} PDFs to index.")
    print("Loading SentenceTransformer ('all-MiniLM-L6-v2')...")
    model = SentenceTransformer("all-MiniLM-L6-v2", device="cpu")
    print("[OK] Embedding model loaded.")

    all_entries = []
    for filename in pdf_files:
        pdf_path = os.path.join(PDF_DIR, filename)
        source_name, jurisdiction, doc_type = infer_metadata(filename)
        print(f"\nProcessing [{jurisdiction} | {doc_type}]: {filename}")

        chunks = extract_chunks_from_pdf(pdf_path, filename)
        if not chunks:
            continue

        # Prepend jurisdiction/source prefix during embedding so semantic search
        # naturally separates State Rules vs Central Code/Rules
        texts_to_encode = [f"[{jurisdiction} - {source_name}] {c}" for c in chunks]
        embeddings = model.encode(
            texts_to_encode,
            batch_size=64,
            normalize_embeddings=True,
            show_progress_bar=False,
        )

        for text, emb in zip(chunks, embeddings):
            all_entries.append({
                "text": text,
                "source": source_name,
                "jurisdiction": jurisdiction,
                "type": doc_type,
                "embedding": [round(float(v), 4) for v in emb],
            })

    print(f"\nVectorization complete. Total entries: {len(all_entries)} chunks.")
    print(f"Writing compact JS payload to {OUTPUT_FILE}...")

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("const KNOWLEDGE_BASE_EMBEDDINGS = ")
        json.dump(all_entries, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    size_mb = os.path.getsize(OUTPUT_FILE) / (1024 * 1024)
    print("=" * 68)
    print(f"[SUCCESS] knowledge.js updated ({len(all_entries)} chunks, {size_mb:.2f} MB)")
    print("=" * 68)


if __name__ == "__main__":
    main()
