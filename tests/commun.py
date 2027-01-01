"""Outils partagés : un petit serveur local et un Chrome sans fenêtre."""
import contextlib, functools, http.server, os, shutil, threading
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent


class _Muet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


@contextlib.contextmanager
def site():
    """Sert le dépôt et donne (navigateur, adresse)."""
    from playwright.sync_api import sync_playwright
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(_Muet, directory=str(RACINE)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    chrome = os.environ.get('CHROME') or shutil.which('google-chrome') or shutil.which('chromium')
    try:
        with sync_playwright() as p:
            nav = p.chromium.launch(executable_path=chrome)
            yield nav, f'http://127.0.0.1:{srv.server_port}/'
            nav.close()
    finally:
        srv.shutdown()


def page(nav, url, l=1400, h=900, **options):
    """Ouvre une page et garde ses erreurs JavaScript dans g.erreurs."""
    g = nav.new_page(viewport={'width': l, 'height': h}, **options)
    g.erreurs = []
    g.on('pageerror', lambda e: g.erreurs.append(str(e)[:200]))
    g.goto(url)
    return g


class Bilan:
    def __init__(self):
        self.ko = 0

    def __call__(self, ok, texte, detail=''):
        self.ko += not ok
        print('ok ' if ok else 'KO ', texte, '' if ok else detail)

    def fin(self):
        print('TOTAL KO', self.ko)
        raise SystemExit(bool(self.ko))
