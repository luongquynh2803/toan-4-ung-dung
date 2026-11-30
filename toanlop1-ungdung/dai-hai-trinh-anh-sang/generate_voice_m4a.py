#!/usr/bin/env python3
"""
Pre-generate Vietnamese voice lines (.m4a AAC) for Đại Hải Trình Ánh Sáng.
Uses GEMINI_API_KEY from ../google.env (gemini-2.5-flash-preview-tts, Aoede voice)
with automatic fallback to macOS Vietnamese voice 'Linh', then compresses to compact .m4a.
"""
import base64
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
ENV_FILE = ROOT / "google.env"
NARRATION_FILE = HERE / "narration.mjs"
AUDIO_DIR = HERE / "audio"
MANIFEST_FILE = AUDIO_DIR / "manifest.json"


def load_api_key() -> str:
    if not ENV_FILE.exists():
        return ""
    for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line.startswith("GEMINI_API_KEY="):
            return line.split("=", 1)[1].strip()
    return ""


def parse_lines() -> dict[str, str]:
    node_code = (
        f"import {{ lines }} from {json.dumps(str(NARRATION_FILE))};"
        "console.log(JSON.stringify(lines));"
    )
    res = subprocess.run(["node", "--input-type=module", "-e", node_code], capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def wav_to_m4a(wav_path: pathlib.Path, out_m4a: pathlib.Path) -> None:
    subprocess.run(
        ["afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", str(wav_path), str(out_m4a)],
        check=True,
        capture_output=True,
    )


def write_pcm_wav(pcm: bytes, wav_path: pathlib.Path) -> None:
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)
        wf.writeframes(pcm)


def synth_gemini(api_key: str, text: str, out_m4a: pathlib.Path) -> bool:
    if not api_key:
        return False
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key={api_key}"
    payload = {
        "contents": [{"parts": [{"text": f'Read this cheerful Vietnamese children\'s game line clearly and warmly: "{text}"'}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": "Aoede"}
                }
            },
        },
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        cands = data.get("candidates", [])
        if cands and "content" in cands[0]:
            b64 = cands[0]["content"]["parts"][0]["inlineData"]["data"]
            pcm = base64.b64decode(b64)
            if len(pcm) < 2000:
                return False
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
                tmp_path = pathlib.Path(tmp.name)
            try:
                write_pcm_wav(pcm, tmp_path)
                wav_to_m4a(tmp_path, out_m4a)
            finally:
                tmp_path.unlink(missing_ok=True)
            return out_m4a.exists() and out_m4a.stat().st_size > 1000
    except urllib.error.HTTPError as exc:
        print(f"  [gemini-http-{exc.code}] fallback to Linh", flush=True)
    except urllib.error.URLError as exc:
        print(f"  [network-blocked] {exc.reason}", flush=True)
        raise SystemExit(2)
    except Exception as exc:
        print(f"  [gemini-fallback] {exc.__class__.__name__}: {exc}", flush=True)
    return False


def synth_macos_linh(text: str, out_m4a: pathlib.Path) -> bool:
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_path = pathlib.Path(tmp.name)
    try:
        subprocess.run(
            ["say", "-v", "Linh", "--data-format=LEI16@24000", "-o", str(tmp_path), text],
            check=True,
            capture_output=True,
        )
        wav_to_m4a(tmp_path, out_m4a)
        return out_m4a.exists() and out_m4a.stat().st_size > 1000
    finally:
        tmp_path.unlink(missing_ok=True)


def main() -> int:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    lines = parse_lines()
    api_key = load_api_key()
    manifest = json.loads(MANIFEST_FILE.read_text(encoding="utf-8")) if MANIFEST_FILE.exists() else {}

    gemini_ok = 0
    linh_ok = 0
    skipped = 0
    consecutive_gemini_fails = 0

    for clip_id, text in lines.items():
        out_m4a = AUDIO_DIR / f"{clip_id}.m4a"
        if out_m4a.exists() and out_m4a.stat().st_size > 1000 and manifest.get(clip_id) == text:
            skipped += 1
            continue

        done = False
        # Avoid hammering Gemini if quota is exhausted (429 / network blocked)
        if api_key and consecutive_gemini_fails < 3:
            done = synth_gemini(api_key, text, out_m4a)
            if done:
                gemini_ok += 1
                consecutive_gemini_fails = 0
                print(f"[OK Gemini] {clip_id}.m4a ({out_m4a.stat().st_size}B)", flush=True)
                time.sleep(0.25)
            else:
                consecutive_gemini_fails += 1

        if not done:
            if synth_macos_linh(text, out_m4a):
                linh_ok += 1
                print(f"[OK Linh]   {clip_id}.m4a ({out_m4a.stat().st_size}B)", flush=True)
            else:
                print(f"[FAIL] {clip_id}", file=sys.stderr)
                return 1

        manifest[clip_id] = text
        MANIFEST_FILE.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Finished audio generation: {len(lines)} total (Gemini={gemini_ok}, Linh={linh_ok}, Skipped={skipped})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
