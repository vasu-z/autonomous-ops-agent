Set-Location $PSScriptRoot
pip install -r requirements.txt -q
$env:DEMO_REPO_PATH = "..\buggy-demo"
$env:BRIDGE_PORT = "8765"
python main.py
