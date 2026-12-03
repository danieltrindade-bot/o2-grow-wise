"""Gera os escopos no modelo novo (auditoria de nov/2026) em public/escopos.

Uso: python3 scripts/build-escopos-v2.py [chave ...]   (sem chave, gera todos)

Cada arquivo em scripts/escopos/<key>.html é só o <body>, com a primeira linha
"<!-- title: ... -->". O CSS é único (scripts/escopos/base.css), com o vidro e
o verde O2. Os escopos ainda no layout antigo continuam vindo de
build-escopos.py e não são tocados aqui.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "escopos"
OUT = ROOT.parent / "public" / "escopos"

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


def build(path: Path, css: str) -> str:
    body = path.read_text(encoding="utf-8")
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
    keys = set(sys.argv[1:])
    for path in sorted(SRC.glob("*.html")):
        if keys and path.stem not in keys:
            continue
        html = build(path, css)
        (OUT / path.name).write_text(html, encoding="utf-8")
        print(f"{path.name}  {len(html) // 1024} KB")


if __name__ == "__main__":
    main()
