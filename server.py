import http.server
import socketserver
import os

PORT = 3000
os.chdir(os.path.dirname(os.path.abspath(__file__)))

handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), handler) as httpd:
    print(f"DOT STAR AI Kitchen running at http://localhost:{PORT}")
    print(f"Press Ctrl+C to stop the server.")
    httpd.serve_forever()
