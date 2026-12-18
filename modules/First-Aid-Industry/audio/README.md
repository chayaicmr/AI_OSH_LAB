# Voice-Over Audio (Hybrid: 380 Neural MP3s + Live Device Speech Fallback)

This folder powers the hybrid voice engine in `../speak_function.js`:

- If an MP3 exists in `manifest.json`, the app plays it directly — works even on phones without local Indian language voice packs.
- For any language without pre-generated MP3s (e.g., Assamese, Odia, Punjabi, or Bhashini's other 12 scheduled languages), it falls back automatically to the **device's built-in Web Speech API (`speechSynthesis`)**, reading the live Bhashini-translated card line by line.

## Current Status

| Language | Locale | Neural Voice (`edge-tts`) | Status |
| :--- | :--- | :--- | :--- |
| English | `en-IN` | `en-IN-NeerjaNeural` | ✅ 38 / 38 MP3s |
| Hindi | `hi-IN` | `hi-IN-SwaraNeural` | ✅ 38 / 38 MP3s |
| Bengali | `bn-IN` | `bn-IN-TanishaaNeural` | ✅ 38 / 38 MP3s |
| Marathi | `mr-IN` | `mr-IN-AarohiNeural` | ✅ 38 / 38 MP3s |
| Gujarati | `gu-IN` | `gu-IN-DhwaniNeural` | ✅ 38 / 38 MP3s |
| Tamil | `ta-IN` | `ta-IN-PallaviNeural` | ✅ 38 / 38 MP3s |
| Telugu | `te-IN` | `te-IN-ShrutiNeural` | ✅ 38 / 38 MP3s |
| Kannada | `kn-IN` | `kn-IN-SapnaNeural` | ✅ 38 / 38 MP3s |
| Malayalam | `ml-IN` | `ml-IN-SobhanaNeural` | ✅ 38 / 38 MP3s |
| Urdu | `ur-IN` | `ur-IN-GulNeural` | ✅ 38 / 38 MP3s |
| Assamese | `as-IN` | Not in public `edge-tts` catalog | Live device voice fallback (or Bhashini Dhruva API) |
| Odia | `or-IN` | Not in public `edge-tts` catalog | Live device voice fallback (or Bhashini Dhruva API) |
| Punjabi | `pa-IN` | Not in public `edge-tts` catalog | Live device voice fallback (or Bhashini Dhruva API) |

## Edit & Regenerate Any Single Card

All reviewed spoken scripts live in `translations/<lang>.json`. To adjust phrasing on any card and regenerate just that MP3:

```powershell
cd modules\First-Aid-Industry
python generate_audio.py --lang bn --only-id 10 --force
```

## Optional: Bhashini Dhruva API (for Assamese, Odia, Punjabi & remaining scheduled languages)

```powershell
$env:BHASHINI_API_KEY = "YOUR_DHRUVA_INFERENCE_KEY"
python generate_audio.py --engine bhashini --lang as,or,pa --gender female --format mp3
```
