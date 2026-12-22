"""Gera os escopos no modelo novo (auditoria de nov/2026) em public/escopos.

Uso: python3 scripts/build-escopos-v2.py [chave ...]   (sem chave, gera todos)

Cada arquivo em scripts/escopos/<key>.html é só o <body>, com a primeira linha
"<!-- title: ... -->". O CSS é único (scripts/escopos/base.css), com o vidro e
o verde O2. O bloco de conteúdo
educacional vem de src/lib/learning.json e entra no lugar de "<!-- learning -->".
Os escopos ainda no layout antigo continuam vindo de
build-escopos.py e não são tocados aqui.
"""

import json
import re
import sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "escopos"
OUT = ROOT.parent / "public" / "escopos"
LEARNING = ROOT.parent / "src" / "lib" / "learning.json"
LEARNING_MARK = "<!-- learning -->"

FONTS = (
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800'
    '&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">'
)

# Cola as duas últimas palavras de títulos e parágrafos para não sobrar palavra sozinha.
NBSP_SCRIPT = """<script>
document.querySelectorAll('h1,h2,h3,p,.signals div').forEach(function(el){
  var w=el.lastChild; if(!w||w.nodeType!==3) return;
  var t=w.nodeValue.replace(/\\s+$/,''); var i=t.lastIndexOf(' '); if(i<1) return;
  var j=t.lastIndexOf(' ',i-1);
  if(t.length-j-1<=15) w.nodeValue=t.slice(0,i)+'\\u00a0'+t.slice(i+1);
});
</script>"""


def learning_block(key: str, learning: dict) -> str:
    """Faixa de conteúdo educacional, com o mesmo texto das propostas."""
    items = "".join(
        f'<div><div class="k mono">{escape(i["when"])}</div>'
        f'<b>{escape(i["title"])}</b><p>{escape(i["text"])}</p></div>'
        for i in learning["services"][key]["items"]
    )
    return (
        '<div class="learn gl gg">\n'
        f'    <div class="lh"><h3>{escape(learning["title"])}</h3>'
        f'<span class="mono">{escape(learning["tag"])}</span></div>\n'
        f'    <div class="lg">{items}</div>\n  </div>'
    )


def build(path: Path, css: str, learning: dict) -> str:
    body = path.read_text(encoding="utf-8")
    if body.count(LEARNING_MARK) != 1:
        raise ValueError(f"{path.name}: precisa de um '{LEARNING_MARK}' na seção 'O que a O2 faz'")
    body = body.replace(LEARNING_MARK, learning_block(path.stem, learning))
    m = re.match(r"<!-- title: (.+?) -->\n", body)
    if not m:
        raise ValueError(f"{path.name}: falta a linha '<!-- title: ... -->'")
    body = body[m.end():]
    for bad in ("—", "–"):
        if bad in body:
            raise ValueError(f"{path.name}: travessão '{bad}' no texto")
    return (
        "<!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n<meta charset=\"UTF-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n"
        f"<title>{m.group(1)}</title>\n{FONTS}\n<style>\n{css}</style>\n</head>\n<body>\n"
        f"{body}{NBSP_SCRIPT}\n</body>\n</html>\n"
    )


def main() -> None:
    css = (SRC / "base.css").read_text(encoding="utf-8")
    learning = json.loads(LEARNING.read_text(encoding="utf-8"))
    keys = set(sys.argv[1:])
    for path in sorted(SRC.glob("*.html")):
        if keys and path.stem not in keys:
            continue
        html = build(path, css, learning)
        (OUT / path.name).write_text(html, encoding="utf-8")
        print(f"{path.name}  {len(html) // 1024} KB")


if __name__ == "__main__":
    main()
