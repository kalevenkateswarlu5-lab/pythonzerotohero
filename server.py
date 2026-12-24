# Python backend: website ni serve chesthundi. Run: python server.py
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).parent))
print("Open http://localhost:8000")
ThreadingHTTPServer(("localhost", 8000), handler).serve_forever()
