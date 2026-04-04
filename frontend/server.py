#!/usr/bin/env python3
import http.server
import socketserver
import os

PORT = 3000
os.chdir(r'c:\Users\ayush\OneDrive\Desktop\coding\gigshield\frontend')

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    print(f"Server running at http://0.0.0.0:{PORT}")
    httpd.serve_forever()
