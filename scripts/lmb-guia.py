#!/usr/bin/env python3
"""Genera la guía 22MW (22mw/guia/index.html) a partir de los archivos del sistema.

Lee: roles (.kilo/agents), skills de Kilo (.kilo/skills), comandos (22mw/comandos),
tus skills (22mw/skills), tus reglas (22mw/REGLAS.md) y las explicaciones para humanos
(22mw/guia/explicaciones.tsv) y los prompts preparados (22mw/guia/prompts.md). Mete todo en 22mw/guia/plantilla.html.

Uso: python3 scripts/lmb-guia.py [CARPETA_LMB]   (por defecto, la carpeta de este script/..)
"""
import datetime
import json
import re
import subprocess
import sys
from pathlib import Path

RAIZ = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
GUIA = RAIZ / "22mw" / "guia"

# Cómo se usa cada rol en Claude y Codex (CLAUDE.md / AGENTS.override.md).
MODO_ROL = {
    "jefe-proyecto": "Sesión principal",
    "estratega": "Conversa contigo (sesión principal)",
    "creativo": "Conversa contigo (sesión principal)",
    "redactor": "Conversa contigo (sesión principal)",
    "arquitecto": "Trabaja solo (subagente)",
    "desarrollador": "Trabaja solo (subagente)",
}
ORDEN_ROLES = list(MODO_ROL)


def frontmatter(ruta: Path) -> dict:
    texto = ruta.read_text(encoding="utf-8", errors="replace")
    m = re.match(r"^﻿?---\n(.*?)\n---", texto, re.S)
    datos = {}
    if m:
        for linea in m.group(1).splitlines():
            if ":" in linea and not linea.startswith(" "):
                k, v = linea.split(":", 1)
                datos[k.strip()] = v.strip().strip('"').strip("'")
    return datos


def leer_explicaciones() -> dict:
    out = {}
    ruta = GUIA / "explicaciones.tsv"
    for linea in ruta.read_text(encoding="utf-8").splitlines():
        if not linea.strip() or linea.startswith("#"):
            continue
        partes = linea.split("\t")
        if len(partes) >= 3:
            out[partes[0].strip()] = {"grupo": partes[1].strip(), "humano": partes[2].strip()}
    return out


def rel(p: Path) -> str:
    return str(p.relative_to(RAIZ))


def main() -> None:
    expl = leer_explicaciones()
    usados = set()

    def ficha(nombre, tipo, tecnica="", ruta="", extra=None):
        e = expl.get(nombre)
        if e:
            usados.add(nombre)
        f = {
            "nombre": nombre,
            "tipo": tipo,
            "grupo": e["grupo"] if e else "Pendiente de explicar",
            "humano": e["humano"] if e else "",
            "tecnica": tecnica,
            "ruta": ruta,
        }
        f.update(extra or {})
        return f

    # Roles y qué skills nombra cada uno
    agentes = {p.stem: p for p in sorted((RAIZ / ".kilo" / "agents").glob("*.md"))}
    textos_agente = {n: p.read_text(encoding="utf-8", errors="replace") for n, p in agentes.items()}
    skills_kilo = sorted(d for d in (RAIZ / ".kilo" / "skills").iterdir() if (d / "SKILL.md").is_file())

    def quien_usa(nombre):
        patron = re.compile(r"(?<![\w-])" + re.escape(nombre) + r"(?![\w-])")
        return [n for n in ORDEN_ROLES if n in textos_agente and patron.search(textos_agente[n])]

    roles = []
    for n in sorted(agentes, key=lambda x: ORDEN_ROLES.index(x) if x in ORDEN_ROLES else 99):
        fm = frontmatter(agentes[n])
        skills_rol = [d.name for d in skills_kilo if re.search(r"(?<![\w-])" + re.escape(d.name) + r"(?![\w-])", textos_agente[n])]
        roles.append(ficha(n, "Rol", fm.get("description", ""), rel(agentes[n]),
                           {"modo": MODO_ROL.get(n, ""), "skills": skills_rol}))

    comandos = []
    for d in sorted((RAIZ / "22mw" / "comandos").glob("*/SKILL.md")):
        fm = frontmatter(d)
        comandos.append(ficha(fm.get("name", d.parent.name), "Comando", fm.get("description", ""), rel(d)))
    orden_expl = list(expl)   # los comandos, en el orden de explicaciones.tsv
    comandos.sort(key=lambda f: orden_expl.index(f["nombre"]) if f["nombre"] in expl else len(orden_expl))

    skills = []
    for d in skills_kilo:
        fm = frontmatter(d / "SKILL.md")
        nombre = fm.get("name", d.name)
        skills.append(ficha(nombre, "Skill LMB", fm.get("description", ""), rel(d / "SKILL.md"), {"roles": quien_usa(nombre)}))

    propias = []
    base_propias = RAIZ / "22mw" / "skills"
    if base_propias.is_dir():
        for s in sorted(base_propias.rglob("SKILL.md")):
            fm = frontmatter(s)
            propias.append(ficha(fm.get("name", s.parent.name), "Tu skill", fm.get("description", ""), rel(s)))

    otros = [ficha(n, "Script" if e["grupo"] == "Scripts" else "Kilo") for n, e in expl.items()
             if e["grupo"] in ("Scripts", "Kilo")]

    # Reglas 22MW: bloques y reglas numeradas
    reglas, bloque = [], ""
    for linea in (RAIZ / "22mw" / "REGLAS.md").read_text(encoding="utf-8").splitlines():
        if linea.startswith("## "):
            bloque = linea[3:].strip()
        m = re.match(r"^(\d+)\.\s+(.*)", linea)
        if m:
            reglas.append({"n": int(m.group(1)), "bloque": bloque, "texto": m.group(2), "items": []})
        elif reglas and re.match(r"^\s+- ", linea):   # viñetas de una regla larga
            reglas[-1]["items"].append(linea.strip()[2:])

    # Reglas de LMB (AGENTS.md), marcando las que chocan con las tuyas
    choques = {k[4:]: v["humano"] for k, v in expl.items() if k.startswith("lmb:")}
    reglas_lmb, bloque, n = [], "Cómo trabajar", 0
    choques_usados = set()
    for linea in (RAIZ / "AGENTS.md").read_text(encoding="utf-8").splitlines():
        if linea.startswith("## "):
            bloque = linea[3:].strip()
        elif linea.startswith("- "):
            n += 1
            texto = linea[2:].strip()
            choque = next((v for k, v in choques.items() if k in texto), "")
            choques_usados.update(k for k in choques if k in texto)
            reglas_lmb.append({"n": n, "bloque": bloque, "texto": texto, "choque": choque})

    # Prompts preparados: «## Título», «Para qué: ...» y el prompt en un bloque de código
    prompts, avisos_prompts = [], []
    ruta_prompts = GUIA / "prompts.md"
    if ruta_prompts.is_file():
        for trozo in re.split(r"(?m)^## ", ruta_prompts.read_text(encoding="utf-8"))[1:]:
            titulo, _, cuerpo = trozo.partition("\n")
            para = re.search(r"(?m)^(?:\*\*)?Para qu[ée]:(?:\*\*)?\s*(.+)$", cuerpo)
            codigo = re.search(r"```[^\n]*\n(.*?)\n```", cuerpo, re.S)
            if not (para and codigo):
                avisos_prompts.append(titulo.strip() or "(sin título)")
                continue
            prompts.append({"titulo": titulo.strip(), "para": para.group(1).strip(), "texto": codigo.group(1).strip()})

    sin_explicar = [f["nombre"] for f in skills + comandos + propias if f["grupo"] == "Pendiente de explicar"]
    sobran = sorted(set(expl) - usados - {o["nombre"] for o in otros} - {k for k in expl if k.startswith("lmb:")})
    sobran += ["lmb:" + k + " (ya no está en AGENTS.md)" for k in choques if k not in choques_usados]

    # Versión 22MW y novedades (commits de lmb con «(22MW x.y)»)
    v22 = (RAIZ / "22mw" / "VERSION").read_text(encoding="utf-8").strip() if (RAIZ / "22mw" / "VERSION").is_file() else ""
    novedades = []
    try:
        log = subprocess.run(["git", "-C", str(RAIZ), "log", "--format=%ad\t%s", "--date=short"],
                             capture_output=True, text=True, timeout=20).stdout
        vistas = set()
        for linea in log.splitlines():
            fecha, _, asunto = linea.partition("\t")
            m = re.search(r"\((?:22MW )?(\d+\.\d+)\)\s*$", asunto)
            if m and m.group(1) not in vistas:
                vistas.add(m.group(1))
                texto = re.sub(r"^[a-z]+(\([^)]*\))?:\s*", "", asunto[:m.start()]).strip()
                novedades.append({"version": m.group(1), "fecha": fecha, "texto": texto[:1].upper() + texto[1:]})
    except (OSError, subprocess.SubprocessError):
        pass
    if v22 and not any(n["version"] == v22 for n in novedades):
        novedades.insert(0, {"version": v22, "fecha": datetime.date.today().isoformat(), "texto": "En preparación (aún sin commit)."})

    datos = {
        "generada": datetime.date.today().isoformat(),
        "version_22mw": v22, "novedades": novedades,
        "version": json.loads((RAIZ / "MANIFIESTO-PAQUETE.json").read_text(encoding="utf-8")).get("version", "")
        if (RAIZ / "MANIFIESTO-PAQUETE.json").is_file() else "",
        "roles": roles, "comandos": comandos, "skills": skills, "propias": propias,
        "otros": otros, "prompts": prompts, "reglas": reglas, "reglas_lmb": reglas_lmb,
        "orden_grupos": list(dict.fromkeys(e["grupo"] for k, e in expl.items() if not k.startswith("lmb:"))),
    }
    plantilla = (GUIA / "plantilla.html").read_text(encoding="utf-8")
    blob = json.dumps(datos, ensure_ascii=False).replace("</", "<\\/")
    salida = plantilla.replace("/*DATOS*/null", blob)
    (GUIA / "index.html").write_text(salida, encoding="utf-8")

    print(f"Guía generada: {rel(GUIA / 'index.html')}  ({len(roles)} roles, {len(comandos)} comandos, "
          f"{len(skills)} skills LMB, {len(propias)} tuyas, {len(prompts)} prompts, {len(reglas)} reglas tuyas, {len(reglas_lmb)} de LMB, "
          f"{sum(1 for r in reglas_lmb if r['choque'])} choques)")
    if avisos_prompts:
        print("AVISO, prompts sin «Para qué:» o sin bloque de código (no salen): " + ", ".join(avisos_prompts))
    if sin_explicar:
        print("AVISO, sin explicación en explicaciones.tsv (salen como «pendiente de explicar»): " + ", ".join(sin_explicar))
    if sobran:
        print("AVISO, en explicaciones.tsv pero ya no existen: " + ", ".join(sobran))


if __name__ == "__main__":
    main()
