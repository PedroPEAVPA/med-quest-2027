from html.parser import HTMLParser
from pathlib import Path
import json
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"
ENGINE = ROOT / "ultron" / "engine.js"
PROFILE = ROOT / "ultron" / "profile.json"
EXAM_BANK = ROOT / "data" / "exam-bank.json"
TESTS = ROOT / "scripts" / "test_ultron.js"

class AuditParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.inline_scripts = []
        self.in_script = False
        self.current_script = []
        self.script_count = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "script":
            self.script_count += 1
            self.in_script = not bool(attrs.get("src"))
            self.current_script = []
    def handle_data(self, data):
        if self.in_script:
            self.current_script.append(data)
    def handle_endtag(self, tag):
        if tag == "script" and self.in_script:
            self.inline_scripts.append("".join(self.current_script))
            self.in_script = False
            self.current_script = []

html = HTML.read_text(encoding="utf-8")
parser = AuditParser()
parser.feed(html)
parser.close()

duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
assert not duplicates, f"IDs HTML duplicados: {duplicates}"

references = set(re.findall(r'getElementById\("([^"]+)"\)', html))
missing = sorted(references - set(parser.ids))
assert not missing, f"getElementById sem elemento correspondente: {missing}"

assert "<html" in html.lower() and "</html>" in html.lower(), "Estrutura HTML incompleta"
assert "ULTRON.respond(value)" in html, "Integração local do ULTRON não encontrada"
assert not re.search(r'\bfetch\s*\(\s*["\']https?://', html, re.I), "Chamada para servidor externo encontrada no frontend"
assert not re.search(r"(?:api[_-]?key|anon[_-]?key|endpoint[_-]?url)", html, re.I), "Campo de credencial/endereço externo encontrado no frontend"

with tempfile.TemporaryDirectory() as tmp:
    for index, source in enumerate(parser.inline_scripts):
        if source.strip():
            path = Path(tmp) / f"inline-{index}.js"
            path.write_text(source, encoding="utf-8")
            subprocess.run(["node", "--check", str(path)], check=True)
    subprocess.run(["node", "--check", str(ENGINE)], check=True)
    subprocess.run(["node", str(TESTS)], check=True)

exam_bank = json.loads(EXAM_BANK.read_text(encoding="utf-8"))
assert exam_bank.get("schemaVersion"), "Versão do banco de provas ausente"
assert isinstance(exam_bank.get("exams"), list) and len(exam_bank["exams"]) >= 4, "Inventário de provas incompleto"
for exam in exam_bank["exams"]:
    assert exam.get("sourceUrl", "").startswith("https://"), f"Fonte oficial inválida: {exam.get('id')}"
profile = json.loads(PROFILE.read_text(encoding="utf-8"))
assert profile.get("name") == "ULTRON", "Perfil ULTRON inválido"

print("VALIDAÇÃO CONCLUÍDA")
print(f"- IDs HTML: {len(parser.ids)}; duplicados: 0")
print(f"- Referências getElementById: {len(references)}; ausentes: 0")
print(f"- Scripts inline verificados: {len(parser.inline_scripts)}")
print("- Motor local: sintaxe JavaScript válida e testes funcionais aprovados")
print("- Perfil JSON: válido")
print(f"- Inventário de provas: {len(exam_bank['exams'])} fontes/edições registradas")
print("- Sem chamadas para servidores externos ou campos de credenciais no frontend")
