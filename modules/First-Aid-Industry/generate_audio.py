#!/usr/bin/env python3
"""
Batch-generate studio-quality voice-over audio for the First Aid module.

Supports TWO engines:
  1. --engine edge     (DEFAULT — FREE, NO API KEY, NO ffmpeg needed, writes .mp3)
     Supports 13 Indian locales via Microsoft Edge Neural TTS (`edge-tts`):
       en, hi, bn, as, or, ta, te, kn, ml, mr, gu, pa, ur
     Optionally drafts translations into audio/translations/<lang>.json using
     `deep-translator` (--auto-translate) so you can medically review/edit text first.

  2. --engine bhashini (Optional — requires BHASHINI_API_KEY env var)
     Uses Government of India Bhashini Dhruva Pipeline API (NMT + TTS).

Examples (PowerShell):
  # Install free packages (one time)
  pip install edge-tts deep-translator

  # Step 1: Test 1 card in English + Hindi + Bengali
  python generate_audio.py --lang en,hi,bn --only-id 10 --auto-translate

  # Step 2: Generate all 13 Indian languages (all 38 cards)
  python generate_audio.py --lang all13 --auto-translate

  # Step 3: After editing any medical wording in audio/translations/<lang>.json:
  python generate_audio.py --lang bn --only-id 10 --force

  # Preview without calling network / installing packages:
  python generate_audio.py --lang all13 --dry-run
"""

import argparse
import asyncio
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

PIPELINE_URL = "https://dhruva-api.bhashini.gov.in/services/inference/pipeline"

# 13 Indian languages supported by edge-tts neural voices
ALL_13_LANGS = ["en", "hi", "bn", "as", "or", "ta", "te", "kn", "ml", "mr", "gu", "pa", "ur"]

EDGE_VOICES = {
    "en": {"locale": "en-IN", "female": "en-IN-NeerjaNeural",   "male": "en-IN-PrabhatNeural"},
    "hi": {"locale": "hi-IN", "female": "hi-IN-SwaraNeural",    "male": "hi-IN-MadhurNeural"},
    "bn": {"locale": "bn-IN", "female": "bn-IN-TanishaaNeural", "male": "bn-IN-BashkarNeural"},
    "as": {"locale": "as-IN", "female": "as-IN-YashicaNeural",  "male": "as-IN-PriyomNeural"},
    "or": {"locale": "or-IN", "female": "or-IN-SubhasiniNeural","male": "or-IN-SaunakNeural"},
    "ta": {"locale": "ta-IN", "female": "ta-IN-PallaviNeural",  "male": "ta-IN-ValluvarNeural"},
    "te": {"locale": "te-IN", "female": "te-IN-ShrutiNeural",   "male": "te-IN-MohanNeural"},
    "kn": {"locale": "kn-IN", "female": "kn-IN-SapnaNeural",    "male": "kn-IN-GaganNeural"},
    "ml": {"locale": "ml-IN", "female": "ml-IN-SobhanaNeural",  "male": "ml-IN-MidhunNeural"},
    "mr": {"locale": "mr-IN", "female": "mr-IN-AarohiNeural",   "male": "mr-IN-ManoharNeural"},
    "gu": {"locale": "gu-IN", "female": "gu-IN-DhwaniNeural",   "male": "gu-IN-NiranjanNeural"},
    "pa": {"locale": "pa-IN", "female": "pa-IN-VaaniNeural",    "male": "pa-IN-OjasNeural"},
    "ur": {"locale": "ur-IN", "female": "ur-IN-GulNeural",      "male": "ur-IN-SalmanNeural"},
}

# GoogleTranslator language codes (for --auto-translate drafts)
GTRANS_CODES = {
    "hi": "hi", "bn": "bn", "as": "as", "or": "or",
    "ta": "ta", "te": "te", "kn": "kn", "ml": "ml",
    "mr": "mr", "gu": "gu", "pa": "pa", "ur": "ur",
}

# Default Bhashini AI4Bharat service IDs
DEFAULT_NMT_SERVICE = "ai4bharat/indictrans-v2-all-gpu--t4"
DEFAULT_TTS_SERVICES = {
    "en": "ai4bharat/indic-tts-coqui-misc-gpu--t4",
    "hi": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "bn": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "as": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "gu": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "mr": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "or": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "pa": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "ne": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "ta": "ai4bharat/indic-tts-coqui-dravidian-gpu--t4",
    "te": "ai4bharat/indic-tts-coqui-dravidian-gpu--t4",
    "kn": "ai4bharat/indic-tts-coqui-dravidian-gpu--t4",
    "ml": "ai4bharat/indic-tts-coqui-dravidian-gpu--t4",
    "brx": "ai4bharat/indic-tts-coqui-misc-gpu--t4",
    "mni": "ai4bharat/indic-tts-coqui-misc-gpu--t4",
    "ur": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "sa": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "mai": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "doi": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "kok": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "ks": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "sd": "ai4bharat/indic-tts-coqui-indo_aryan-gpu--t4",
    "sat": "ai4bharat/indic-tts-coqui-misc-gpu--t4",
}

LANG_NAMES = {
    "en": "English (en-IN)",
    "hi": "Hindi (hi-IN)",
    "bn": "Bengali (bn-IN)",
    "as": "Assamese (as-IN)",
    "or": "Odia (or-IN)",
    "ta": "Tamil (ta-IN)",
    "te": "Telugu (te-IN)",
    "kn": "Kannada (kn-IN)",
    "ml": "Malayalam (ml-IN)",
    "mr": "Marathi (mr-IN)",
    "gu": "Gujarati (gu-IN)",
    "pa": "Punjabi (pa-IN)",
    "ur": "Urdu (ur-IN)",
    "ne": "Nepali",
    "sa": "Sanskrit",
    "kok": "Konkani",
    "mai": "Maithili",
    "brx": "Bodo",
    "doi": "Dogri",
    "ks": "Kashmiri",
    "sd": "Sindhi",
    "mni": "Manipuri",
    "sat": "Santali",
}


def parse_js_string_array(array_src: str) -> list[str]:
    """Extract single- or double-quoted string literals from a JS array literal."""
    items = []
    pattern = re.compile(r"""(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)')""")
    for m in pattern.finditer(array_src):
        val = m.group(1) if m.group(1) is not None else m.group(2)
        val = val.replace('\\"', '"').replace("\\'", "'").replace("\\\\", "\\")
        items.append(val.strip())
    return items


def load_first_aid_items(script_path: Path) -> list[dict]:
    """Parse firstAidData.en entries from script.js (supports multi-line objects with extra metadata fields)."""
    src = script_path.read_text(encoding="utf-8")
    # Narrow down to the firstAidData.en array body
    block_match = re.search(r"const\s+firstAidData\s*=\s*\{\s*en\s*:\s*\[(.*?)\n\s*\]\s*\};", src, re.DOTALL)
    body = block_match.group(1) if block_match else src

    entry_re = re.compile(
        r"""\{\s*id:\s*(\d+)\b.*?title:\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)').*?do:\s*\[(.*?)\].*?dont:\s*\[(.*?)\]\s*\}""",
        re.DOTALL,
    )
    items = []
    for m in entry_re.finditer(body):
        item_id = int(m.group(1))
        title = (m.group(2) if m.group(2) is not None else m.group(3)).strip()
        do_list = parse_js_string_array(m.group(4))
        dont_list = parse_js_string_array(m.group(5))
        items.append({
            "id": item_id,
            "title": title,
            "do": do_list,
            "dont": dont_list,
        })
    items.sort(key=lambda x: x["id"])
    return items


def build_english_script(item: dict) -> str:
    """Create a clear, spoken-friendly English script for one first-aid card."""
    if item["id"] == 38:
        do_text = ". ".join(item["do"])
        dont_text = ". ".join(item["dont"])
        return f"{item['title']}. Follow the statutory provisions mandatorily. Key requirements: {do_text}. Avoid: {dont_text}."
    do_text = ". ".join(item["do"])
    dont_text = ". ".join(item["dont"])
    return f"{item['title']}. What to do: {do_text}. What not to do: {dont_text}."


def load_json_file(path: Path, default: dict) -> dict:
    if path.exists():
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
        except json.JSONDecodeError:
            pass
    return dict(default)


def save_json_file(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


# MyMemoryTranslator locale codes (uses 500-char max per call, chunked automatically)
MYMEMORY_CODES = {
    "hi": "hi-IN", "bn": "bn-IN", "as": "as-IN", "or": "or-IN",
    "ta": "ta-IN", "te": "te-IN", "kn": "kn-IN", "ml": "ml-IN",
    "mr": "mr-IN", "gu": "gu-IN", "pa": "pa-IN", "ur": "ur-IN",
}

def split_into_chunks(text: str, max_len: int = 420) -> list[str]:
    """Split text along sentence boundaries so every chunk fits free translator limits."""
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    chunks = []
    cur = ""
    for s in sentences:
        if not s:
            continue
        if len(cur) + len(s) + 1 <= max_len:
            cur = f"{cur} {s}".strip()
        else:
            if cur:
                chunks.append(cur)
            if len(s) <= max_len:
                cur = s
            else:
                # Hard-split overly long single sentence by words
                words = s.split()
                part = ""
                for w in words:
                    if len(part) + len(w) + 1 <= max_len:
                        part = f"{part} {w}".strip()
                    else:
                        if part:
                            chunks.append(part)
                        part = w
                cur = part
    if cur:
        chunks.append(cur)
    return chunks


# ---------- Translation helper (reviewable JSON files) ----------
def get_or_draft_translation(
    lang: str,
    item_id: str,
    english_text: str,
    translations_dir: Path,
    auto_translate: bool,
    translator_mode: str = "auto",
    mymemory_email: str | None = None,
) -> str | None:
    """Return reviewed/cached text from audio/translations/<lang>.json, optionally auto-drafting."""
    trans_path = translations_dir / f"{lang}.json"
    cache = load_json_file(trans_path, {})

    if lang == "en":
        if item_id not in cache:
            cache[item_id] = english_text
            save_json_file(trans_path, cache)
        return cache.get(item_id, english_text)

    if cache.get(item_id):
        return cache[item_id]

    if not auto_translate:
        return None

    try:
        from deep_translator import GoogleTranslator, MyMemoryTranslator
    except ImportError:
        raise RuntimeError(
            "Missing 'deep-translator'. Install with: pip install deep-translator "
            f"(or manually add translations to {trans_path})"
        )

    translated = None
    last_err = None

    if translator_mode in ("auto", "google"):
        try:
            target = GTRANS_CODES.get(lang, lang)
            translated = GoogleTranslator(source="en", target=target).translate(english_text)
        except Exception as exc:
            last_err = exc
            if translator_mode == "google":
                raise

    if not translated and translator_mode in ("auto", "mymemory"):
        try:
            mm_target = MYMEMORY_CODES.get(lang, f"{lang}-IN")
            kwargs = {"source": "en-IN", "target": mm_target}
            if mymemory_email:
                kwargs["email"] = mymemory_email
            mm = MyMemoryTranslator(**kwargs)
            parts = [mm.translate(chunk) for chunk in split_into_chunks(english_text, 420)]
            translated = " ".join(p.strip() for p in parts if p and p.strip())
        except Exception as exc:
            last_err = exc

    if not translated:
        raise RuntimeError(f"Translation failed for {lang} id={item_id}: {last_err}")

    cache[item_id] = translated.strip()
    save_json_file(trans_path, cache)
    return cache[item_id]


# ---------- Engine 1: edge-tts (FREE, NO API KEY) ----------
# Check if a locale is actually present in live edge-tts voice list
async def resolve_edge_voice(lang: str, gender: str, available_voices: list[dict] | None) -> str | None:
    cfg = EDGE_VOICES[lang]
    preferred = cfg[gender]
    alt_gender = "male" if gender == "female" else "female"
    fallback = cfg[alt_gender]

    if not available_voices:
        return preferred

    names = {v.get("ShortName") for v in available_voices}
    if preferred in names:
        return preferred
    if fallback in names:
        print(f"  [INFO] Voice {preferred} unavailable; using {fallback}")
        return fallback

    # Last-resort match by exact locale
    loc = cfg["locale"].lower()
    for v in available_voices:
        if str(v.get("Locale", "")).lower() == loc and v.get("ShortName"):
            return v["ShortName"]
    return None


async def synth_edge_tts(text: str, voice: str, rate: str, dest: Path, retries: int = 2) -> None:
    import edge_tts

    dest.parent.mkdir(parents=True, exist_ok=True)
    last_err = None
    for attempt in range(retries + 1):
        try:
            communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
            await communicate.save(str(dest))
            return
        except Exception as exc:
            last_err = exc
            if dest.exists() and dest.stat().st_size == 0:
                dest.unlink(missing_ok=True)
            if attempt < retries:
                await asyncio.sleep(1.0 * (attempt + 1))
    raise last_err


# ---------- Engine 2: Bhashini Dhruva API (optional) ----------
def call_bhashini_pipeline(
    api_key: str,
    text: str,
    target_lang: str,
    gender: str,
    nmt_service: str,
    tts_service: str,
) -> bytes:
    """Call Bhashini Dhruva Pipeline API (optional NMT + TTS) and return raw WAV audio bytes."""
    tasks = []
    if target_lang != "en":
        tasks.append({
            "taskType": "translation",
            "config": {
                "language": {"sourceLanguage": "en", "targetLanguage": target_lang},
                "serviceId": nmt_service,
            },
        })
    tasks.append({
        "taskType": "tts",
        "config": {
            "language": {"sourceLanguage": target_lang},
            "serviceId": tts_service,
            "gender": gender,
        },
    })

    payload = {"pipelineTasks": tasks, "inputData": {"input": [{"source": text}]}}
    req = urllib.request.Request(
        PIPELINE_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Accept": "*/*",
            "Content-Type": "application/json",
            "Authorization": api_key,
        },
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=90) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    for task_out in data.get("pipelineResponse", []):
        if task_out.get("taskType") == "tts":
            audio_list = task_out.get("audio", [])
            if audio_list and audio_list[0].get("audioContent"):
                return base64.b64decode(audio_list[0]["audioContent"])

    raise RuntimeError(f"No TTS audioContent returned for target_lang={target_lang}")


def save_wav_or_mp3(raw_wav: bytes, dest: Path, fmt: str) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if fmt == "mp3":
        if not shutil.which("ffmpeg"):
            raise RuntimeError("ffmpeg is not installed on PATH. Use --format wav or --engine edge.")
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            tmp.write(raw_wav)
            tmp_path = Path(tmp.name)
        try:
            subprocess.run(
                ["ffmpeg", "-y", "-i", str(tmp_path), "-codec:a", "libmp3lame", "-b:a", "48k", "-ac", "1", str(dest)],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
        finally:
            tmp_path.unlink(missing_ok=True)
    else:
        dest.write_bytes(raw_wav)


def run_edge(args, base_dir: Path, items: list[dict], langs: list[str], manifest: dict, manifest_path: Path) -> int:
    translations_dir = base_dir / "audio" / "translations"
    available_voices = None

    if not args.dry_run:
        try:
            import edge_tts
        except ImportError:
            print("ERROR: 'edge-tts' is not installed. Run: pip install edge-tts deep-translator", file=sys.stderr)
            return 1
        try:
            available_voices = asyncio.run(edge_tts.list_voices())
        except Exception as exc:
            print(f"WARNING: Could not fetch live edge-tts voice list ({exc}); using default voice IDs.")

    # Always keep English template synced with latest script.js
    en_path = translations_dir / "en.json"
    en_cache = {}
    for it in items:
        cid = str(it["id"])
        en_cache[cid] = build_english_script(it)
    save_json_file(en_path, en_cache)

    for lang in langs:
        if lang not in EDGE_VOICES:
            print(f"WARNING: '{lang}' is not supported by edge-tts preset list; skipping. Use --engine bhashini for it.")
            continue

        voice = (
            EDGE_VOICES[lang][args.gender]
            if args.dry_run
            else asyncio.run(resolve_edge_voice(lang, args.gender, available_voices))
        )
        if not voice:
            print(f"\n=== [edge-tts] {lang} — {LANG_NAMES.get(lang, lang)}: no live neural voice in edge-tts; skipping (device voice fallback remains active). ===")
            continue
        manifest["languages"][lang] = LANG_NAMES.get(lang, lang)
        manifest["sources"][lang] = "Neural Audio"
        manifest["files"].setdefault(lang, {})

        print(f"\n=== [edge-tts] {lang} — {LANG_NAMES.get(lang, lang)} | voice: {voice} | rate: {args.rate} | concurrency: {args.concurrency} ===")
        if args.dry_run:
            for item in items:
                cid = str(item["id"])
                print(f"  [DRY-RUN] audio/{lang}/{cid}.mp3 <- {item['title']} ({voice})")
            continue

        # Prepare texts (sequentially if auto-translating so translator cache stays safe)
        jobs = []
        for item in items:
            cid = str(item["id"])
            rel_path = f"audio/{lang}/{cid}.mp3"
            dest = base_dir / rel_path
            if dest.exists() and not args.force:
                manifest["files"][lang][cid] = rel_path
                continue
            try:
                spoken_text = get_or_draft_translation(
                    lang=lang,
                    item_id=cid,
                    english_text=build_english_script(item),
                    translations_dir=translations_dir,
                    auto_translate=args.auto_translate,
                    translator_mode=args.translator,
                    mymemory_email=args.mymemory_email,
                )
                if not spoken_text:
                    print(f"  [SKIP] {rel_path} — no text in audio/translations/{lang}.json")
                    continue
                jobs.append((cid, rel_path, dest, spoken_text))
            except Exception as exc:
                print(f"  [ERROR] {rel_path}: {exc}", file=sys.stderr)

        skipped_count = len(items) - len(jobs)
        if skipped_count and not any(not (base_dir / f"audio/{lang}/{it['id']}.mp3").exists() for it in items):
            print(f"  [SKIP] All {len(items)} files already exist.")
            save_json_file(manifest_path, manifest)
            continue

        async def run_batch(batch_jobs):
            sem = asyncio.Semaphore(max(1, args.concurrency))
            ok_count = 0
            err_count = 0

            async def worker(cid, rel_path, dest, spoken_text):
                nonlocal ok_count, err_count
                async with sem:
                    try:
                        await synth_edge_tts(spoken_text, voice, args.rate, dest)
                        manifest["files"][lang][cid] = rel_path
                        ok_count += 1
                        print(f"  [OK] {rel_path} ({dest.stat().st_size // 1024} KB)", flush=True)
                    except Exception as exc:
                        err_count += 1
                        print(f"  [ERROR] {rel_path}: {exc}", file=sys.stderr, flush=True)

            await asyncio.gather(*(worker(*j) for j in batch_jobs))
            return ok_count, err_count

        ok_n, err_n = asyncio.run(run_batch(jobs))
        print(f"  --- Done {lang}: {ok_n} generated, {err_n} failed, {len(manifest['files'][lang])} total in manifest ---")
        save_json_file(manifest_path, manifest)

    if not args.dry_run:
        save_json_file(manifest_path, manifest)
        print(f"\nUpdated {manifest_path}")
        print(f"Review/edit translated scripts anytime in: {translations_dir}")
    return 0


def run_bhashini(args, base_dir: Path, items: list[dict], langs: list[str], manifest: dict, manifest_path: Path) -> int:
    api_key = os.environ.get("BHASHINI_API_KEY", "").strip()
    if not args.dry_run and not api_key:
        print("ERROR: Set BHASHINI_API_KEY environment variable first (or use --engine edge).", file=sys.stderr)
        return 1

    fmt = args.format
    for lang in langs:
        tts_service = args.tts_service or DEFAULT_TTS_SERVICES.get(lang, "ai4bharat/indic-tts-coqui-misc-gpu--t4")
        manifest["languages"][lang] = LANG_NAMES.get(lang, lang)
        manifest["sources"][lang] = "Bhashini Studio Audio"
        manifest["files"].setdefault(lang, {})

        print(f"\n=== [bhashini] {lang} — {LANG_NAMES.get(lang, lang)} | TTS: {tts_service} ===")
        for item in items:
            cid = str(item["id"])
            rel_path = f"audio/{lang}/{cid}.{fmt}"
            dest = base_dir / rel_path
            spoken_text = build_english_script(item)

            if args.dry_run:
                print(f"  [DRY-RUN] {rel_path} <- {item['title']} ({len(spoken_text)} chars)")
                continue

            if dest.exists() and not args.force:
                print(f"  [SKIP] {rel_path} (already exists)")
                manifest["files"][lang][cid] = rel_path
                continue

            try:
                raw_wav = call_bhashini_pipeline(
                    api_key=api_key,
                    text=spoken_text,
                    target_lang=lang,
                    gender=args.gender,
                    nmt_service=args.nmt_service,
                    tts_service=tts_service,
                )
                save_wav_or_mp3(raw_wav, dest, fmt)
                manifest["files"][lang][cid] = rel_path
                print(f"  [OK] {rel_path} ({dest.stat().st_size // 1024} KB)")
            except urllib.error.HTTPError as exc:
                body = exc.read().decode("utf-8", errors="ignore")[:250]
                print(f"  [ERROR] {rel_path}: HTTP {exc.code} — {body}", file=sys.stderr)
            except Exception as exc:
                print(f"  [ERROR] {rel_path}: {exc}", file=sys.stderr)

            save_json_file(manifest_path, manifest)
            if args.delay > 0:
                time.sleep(args.delay)

    if not args.dry_run:
        save_json_file(manifest_path, manifest)
        print(f"\nUpdated {manifest_path}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate voice-over audio for First Aid cards (edge-tts or Bhashini).")
    parser.add_argument("--engine", default="edge", choices=["edge", "bhashini"], help="TTS engine (default: edge — free, no API key)")
    parser.add_argument("--lang", default="all13", help="Comma-separated language codes, or 'all13' for all 13 edge-tts Indian languages")
    parser.add_argument("--gender", default="female", choices=["female", "male"], help="Preferred voice gender")
    parser.add_argument("--rate", default="-10%", help="Speech rate for edge-tts (e.g. -15%%, -10%%, +0%%)")
    parser.add_argument("--format", default="wav", choices=["wav", "mp3"], help="Output format for bhashini engine (edge always writes .mp3)")
    parser.add_argument("--auto-translate", action="store_true", help="Auto-draft missing translations via deep-translator into audio/translations/<lang>.json")
    parser.add_argument("--translator", default="auto", choices=["auto", "google", "mymemory"], help="Translation provider for --auto-translate")
    parser.add_argument("--mymemory-email", help="Optional email for MyMemoryTranslator (raises free daily quota to 50,000 chars)")
    parser.add_argument("--only-id", type=int, help="Generate only a single card ID (useful for testing)")
    parser.add_argument("--force", action="store_true", help="Overwrite existing audio files")
    parser.add_argument("--delay", type=float, default=0.35, help="Delay between requests in seconds (bhashini engine)")
    parser.add_argument("--concurrency", type=int, default=6, help="Concurrent synthesis workers for edge-tts (default: 6)")
    parser.add_argument("--nmt-service", default=DEFAULT_NMT_SERVICE, help="Override Bhashini NMT serviceId")
    parser.add_argument("--tts-service", help="Override Bhashini TTS serviceId")
    parser.add_argument("--dry-run", action="store_true", help="Preview what would be generated without calling network")
    args = parser.parse_args()

    base_dir = Path(__file__).resolve().parent
    script_path = base_dir / "script.js"
    manifest_path = base_dir / "audio" / "manifest.json"

    items = load_first_aid_items(script_path)
    if args.only_id is not None:
        items = [it for it in items if it["id"] == args.only_id]

    if not items:
        print("No matching first-aid items found.", file=sys.stderr)
        return 1

    if args.lang.strip().lower() == "all13":
        langs = list(ALL_13_LANGS)
    else:
        langs = [code.strip().lower() for code in args.lang.split(",") if code.strip()]

    manifest = load_json_file(manifest_path, {"languages": {}, "sources": {}, "files": {}})
    manifest.setdefault("languages", {})
    manifest.setdefault("sources", {})
    manifest.setdefault("files", {})

    if args.engine == "edge":
        return run_edge(args, base_dir, items, langs, manifest, manifest_path)
    return run_bhashini(args, base_dir, items, langs, manifest, manifest_path)


if __name__ == "__main__":
    raise SystemExit(main())
