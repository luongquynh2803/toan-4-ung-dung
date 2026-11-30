#!/usr/bin/env python3
"""
Máy chủ HTTP No-Cache + Thu thập Phản hồi Thời gian thực (Telemetry) từ iPad Safari.
Chạy trên cổng 8081 (0.0.0.0) phục vụ cả Tailscale (100.100.126.84) và Wi-Fi LAN (192.168.0.142).
"""
import http.server
import json
import pathlib
import socketserver
import sys
import time

PORT = 8081
ROOT = pathlib.Path(__file__).resolve().parent


class NoCacheTelemetryHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # Cấm iPad Safari cache file CSS/JS/HTML cũ (tránh lỗi 304 Not Modified)
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def do_POST(self):
        if self.path.startswith("/api/ipad-telemetry"):
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length).decode("utf-8", errors="ignore")
            try:
                payload = json.loads(raw)
            except Exception:
                payload = {"raw": raw}
            client_ip = self.client_address[0]
            ts = time.strftime("%H:%M:%S")
            print(
                f"[IPAD-TELEMETRY {ts} from {client_ip}] "
                f"event={payload.get('event')} | page={payload.get('page')} | "
                f"viewport={payload.get('vw')}x{payload.get('vh')} | "
                f"miniMode={payload.get('miniMode')} | "
                f"free3DRatio={payload.get('free3DRatio')}% | "
                f"detail={json.dumps(payload.get('detail', {}), ensure_ascii=False)}",
                flush=True
            )
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b'{"ok":true}')
            return
        self.send_response(404)
        self.end_headers()


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    with ReusableTCPServer(("0.0.0.0", PORT), NoCacheTelemetryHandler) as httpd:
        print(f"Serving No-Cache + iPad Telemetry HTTP on 0.0.0.0:{PORT} ...", flush=True)
        sys.stdout.flush()
        httpd.serve_forever()
