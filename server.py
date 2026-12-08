#!/usr/bin/env python3
"""Local server for the Stack Overflow look-alike.

Serves this folder at http://localhost:8000 and adds one endpoint,
/fetch?url=<page>, which downloads a web page and returns its HTML so the
Ask Question page can pull the text out of it. Browsers block pages from
reading other sites directly, which is why this has to go through a server.

Run:  python3 server.py [port]
Only listens on 127.0.0.1, so nothing outside this machine can use it.
"""
import http.server
import socketserver
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0 Safari/537.36")
MAX_BYTES = 5 * 1024 * 1024


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path != "/fetch":
            return super().do_GET()
        target = urllib.parse.parse_qs(parsed.query).get("url", [""])[0]
        if urllib.parse.urlparse(target).scheme not in ("http", "https"):
            return self.reply(400, "Only http and https links can be fetched.")
        req = urllib.request.Request(target, headers={
            "User-Agent": UA,
            "Accept": "text/html,application/xhtml+xml",
            "Accept-Language": "en,es;q=0.9",
        })
        try:
            with urllib.request.urlopen(req, timeout=20) as res:
                ctype = res.headers.get("Content-Type", "")
                if "html" not in ctype and "xml" not in ctype:
                    return self.reply(415, "That link isn't a web page.")
                raw = res.read(MAX_BYTES)
                charset = res.headers.get_content_charset() or "utf-8"
                final_url = res.geturl()
        except urllib.error.HTTPError as e:
            return self.reply(502, f"The site answered with an error ({e.code}).")
        except Exception as e:  # DNS failure, timeout, TLS error...
            return self.reply(502, f"Could not load that page ({e.__class__.__name__}).")
        self.reply(200, raw.decode(charset, errors="replace"), final_url)

    def reply(self, status, text, final_url=""):
        body = text.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8" if status == 200 else "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        if final_url:
            self.send_header("X-Final-Url", final_url)
            self.send_header("Access-Control-Expose-Headers", "X-Final-Url")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        if args and "/fetch" in str(args[0]):
            sys.stderr.write("fetch: %s\n" % (fmt % args))


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Open http://localhost:{PORT}/index.html  (Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
