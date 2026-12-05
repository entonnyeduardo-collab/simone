from pathlib import Path
import json
import webbrowser
root = Path(__file__).resolve().parent
raw = (root / '.env').read_text(encoding='utf-8-sig')
(root / 'env-data.js').write_text('window.SIMONE_ENV_TEXT = ' + json.dumps(raw) + ';\n', encoding='utf-8')
webbrowser.open((root / 'index.html').as_uri())
