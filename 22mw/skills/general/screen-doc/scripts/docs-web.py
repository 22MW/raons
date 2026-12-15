#!/usr/bin/env python3
"""Copia para la web de unas guías en Markdown, con las capturas dentro (skill screen-doc, camino D).

Vigente · 2026-12-14 · Nuevo. Sale de _dev/tools/docs-web.py de AI Knowledge, sin rutas de ningún proyecto.

Uso:
  python3 docs-web.py --salida CARPETA --guias es=docs --guias en=docs/en_US [--capturas CARPETA_PNG] [--img CARPETA]

- --guias LENGUA=CARPETA (una por lengua): los .md de esa carpeta (sin subcarpetas) salen en SALIDA/LENGUA/.
- --capturas: convierte cada PNG a WebP (calidad 85, mismo tamaño) en la carpeta de imágenes (por defecto
  SALIDA/img/), sustituyendo las que ya haya con el mismo nombre.
- Cada nota «<!-- captura: id · texto alternativo -->» (sola en su línea) se cambia por su imagen:
  id.webp, id-dia.webp o id-noche.webp; o, si va en trozos, id-1…, id-2… (con -dia o -noche), y entonces el
  texto alternativo lleva «(1/2)», «(2/2)».
- Vacía y rehace SALIDA/LENGUA/; no borra imágenes. Dos ejecuciones con lo mismo dan el mismo resultado.
- Avisa de notas mal escritas, de id que no están en todas las lenguas y de imágenes que ninguna nota usa.
Código de salida: 1 si alguna nota se queda sin imagen; 2 si los argumentos no valen.
Requiere Python 3 y Pillow (pip install Pillow) solo para --capturas.
"""
import argparse
import os
import re
import shutil
import sys
from pathlib import Path

NOTA = re.compile(r"^[ \t]*<!--\s*captura:\s*(\S+)\s*·\s*(.*?)\s*-->[ \t]*$")
SUFIJOS = ("", "-dia", "-noche")


def error(msg: str):
    print(f"ERROR: {msg}", file=sys.stderr)
    sys.exit(2)


def importar(capturas: Path, img: Path) -> int:
    try:
        from PIL import Image
    except ImportError:
        error("falta Pillow para convertir a WebP: pip install Pillow")
    if not capturas.is_dir():
        error(f"no existe la carpeta de capturas: {capturas}")
    img.mkdir(parents=True, exist_ok=True)
    n = 0
    for png in sorted(capturas.glob("*.png")):
        with Image.open(png) as im:
            im.save(img / (png.stem + ".webp"), "WEBP", quality=85, method=6)
        n += 1
    return n


def imagenes_de(id_: str, existentes: set) -> list:
    """Una sola imagen (id, id-dia, id-noche) o los trozos id-1, id-2… en orden."""
    for suf in SUFIJOS:
        if f"{id_}{suf}" in existentes:
            return [f"{id_}{suf}"]
    trozos, i = [], 1
    while True:
        enc = [f"{id_}-{i}{s}" for s in SUFIJOS if f"{id_}-{i}{s}" in existentes]
        if not enc:
            return trozos
        trozos.append(enc[0])
        i += 1


def generar(fuentes, salida: Path, img: Path):
    existentes = {p.stem for p in img.glob("*.webp")} if img.is_dir() else set()
    usadas, sin_imagen, mal = set(), [], []
    ids_por_lengua = {}
    guias = notas = 0
    for lengua, origen in fuentes:
        destino = salida / lengua
        if destino.exists():
            shutil.rmtree(destino)
        destino.mkdir(parents=True)
        ids_por_lengua[lengua] = set()
        for md in sorted(origen.glob("*.md")):
            enlace_img = Path(os.path.relpath(img, destino)).as_posix()
            salida_md = []
            texto = md.read_text(encoding="utf-8")
            for n, linea in enumerate(texto.split("\n"), 1):
                m = NOTA.match(linea)
                if not m:
                    if "<!-- captura" in linea:
                        mal.append(f"{md}:{n}")
                    salida_md.append(linea)
                    continue
                notas += 1
                id_, alt = m.group(1), m.group(2)
                ids_por_lengua[lengua].add(id_)
                trozos = imagenes_de(id_, existentes)
                if not trozos:
                    sin_imagen.append((f"{md}", n, id_))
                    continue
                for k, nombre in enumerate(trozos, 1):
                    a = alt if len(trozos) == 1 else f"{alt} ({k}/{len(trozos)})"
                    if k > 1:
                        salida_md.append("")  # cada trozo en su párrafo, uno debajo del otro
                    salida_md.append(f"![{a}]({enlace_img}/{nombre}.webp)")
                    usadas.add(nombre)
            (destino / md.name).write_text("\n".join(salida_md), encoding="utf-8")
            guias += 1
    return guias, notas, existentes, usadas, sin_imagen, mal, ids_por_lengua


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--salida", type=Path, required=True, help="carpeta de la copia web")
    ap.add_argument("--guias", action="append", required=True, metavar="LENGUA=CARPETA", help="guías de una lengua (se repite)")
    ap.add_argument("--capturas", type=Path, help="carpeta con los PNG de partida")
    ap.add_argument("--img", type=Path, help="carpeta de las imágenes WebP (por defecto SALIDA/img)")
    a = ap.parse_args()

    salida = a.salida.resolve()
    img = (a.img or salida / "img").resolve()
    fuentes, lenguas = [], set()
    for g in a.guias:
        lengua, _, carpeta = g.partition("=")
        if not re.fullmatch(r"[A-Za-z0-9_-]+", lengua) or not carpeta:
            error(f"--guias debe ser LENGUA=CARPETA: {g}")
        if lengua in lenguas or lengua == img.name and img.parent == salida:
            error(f"lengua repetida o con el nombre de la carpeta de imágenes: {lengua}")
        origen = Path(carpeta).resolve()
        if not origen.is_dir():
            error(f"no existe la carpeta de guías: {origen}")
        destino = salida / lengua
        # Nunca se vacía una carpeta que contenga las guías o las imágenes.
        for protegida in (origen, img):
            if protegida == destino or destino in protegida.parents:
                error(f"la salida {destino} contiene {protegida}; elige otra carpeta de salida")
        lenguas.add(lengua)
        fuentes.append((lengua, origen))

    convertidas = importar(a.capturas.resolve(), img) if a.capturas else None
    guias, notas, existentes, usadas, sin_imagen, mal, ids = generar(fuentes, salida, img)
    sobran = sorted(existentes - usadas)
    todos = set().union(*ids.values()) if ids else set()
    desparejados = {l: sorted(todos - v) for l, v in ids.items() if todos - v}

    print("Resumen")
    if convertidas is not None:
        print(f"  Capturas convertidas a WebP: {convertidas}")
    print(f"  Guías procesadas: {guias} ({', '.join(l for l, _ in fuentes)})")
    print(f"  Notas procesadas: {notas}")
    print(f"  Imágenes en {img.name}/: {len(existentes)}; usadas: {len(usadas)}")
    for m in mal:
        print(f"  AVISO: nota mal escrita, se deja igual: {m}")
    for l, faltan in sorted(desparejados.items()):
        print(f"  AVISO: en «{l}» faltan notas que sí están en otra lengua: {', '.join(faltan)}")
    if sobran:
        print(f"  AVISO: imágenes que ninguna nota usa ({len(sobran)}):")
        for s in sobran:
            print(f"    {s}.webp")
    else:
        print("  Imágenes sin usar: 0")
    if sin_imagen:
        print(f"  ERROR: notas sin imagen ({len(sin_imagen)}), quitadas de la copia:")
        for f, n, i in sin_imagen:
            print(f"    {f}:{n}  id {i}")
        sys.exit(1)
    print("  Notas sin imagen: 0")


if __name__ == "__main__":
    main()
