"""Paquete HTML5 autocontenido para Itch.io. Solo biblioteca estándar de Python."""
from pathlib import Path
import argparse
import re
import shutil
import urllib.request
import zipfile

ROOT = Path(__file__).resolve().parents[1]
PHASER = 'https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js'
LICENSE_URL = 'https://raw.githubusercontent.com/phaserjs/phaser/v3.90.0/LICENSE.md'

def build(destination, archive=None):
    destination = Path(destination).resolve()
    if destination == ROOT or ROOT.is_relative_to(destination):
        raise ValueError('El destino debe ser una subcarpeta de salida, nunca la raíz del proyecto o un ancestro.')
    destination.mkdir(parents=True, exist_ok=True)
    # Un destino con contenido ajeno se rechaza: nunca se borra recursivamente.
    allowed = {'js', 'game.js', 'index.html', 'phaser.min.js', 'PHASER-LICENSE.txt', 'LICENSE'}
    unexpected = {p.name for p in destination.iterdir()} - allowed
    if unexpected:
        raise ValueError(f'Destino con archivos ajenos: {unexpected}')
    shutil.copytree(ROOT / 'js', destination / 'js', dirs_exist_ok=True)
    for filename in ('game.js', 'LICENSE'):
        shutil.copy2(ROOT / filename, destination / filename)
    html = (ROOT / 'juego/index.html').read_text(encoding='utf-8')
    html = html.replace('src="../', 'src="').replace(PHASER, 'phaser.min.js')
    (destination / 'index.html').write_text(html, encoding='utf-8')
    for url, filename in ((PHASER, 'phaser.min.js'), (LICENSE_URL, 'PHASER-LICENSE.txt')):
        with urllib.request.urlopen(url, timeout=60) as response:
            (destination / filename).write_bytes(response.read())
    for target in re.findall(r'<script[^>]+src="([^"]+)"', html):
        if '://' in target or not (destination / target).is_file():
            raise ValueError(f'Recurso no incluido: {target}')
    if archive:
        archive = Path(archive).resolve()
        if archive.is_relative_to(destination):
            raise ValueError('El ZIP debe quedar fuera de su contenido.')
        archive.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
            for p in sorted(destination.rglob('*')):
                if p.is_file():
                    z.write(p, p.relative_to(destination).as_posix())
        print(f'ZIP listo: {archive} ({archive.stat().st_size:,} bytes)')
    print(f'Juego autocontenido: {destination}')

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--dest', default=str(ROOT / 'dist'))
    parser.add_argument('--zip')
    args = parser.parse_args()
    build(args.dest, args.zip)
