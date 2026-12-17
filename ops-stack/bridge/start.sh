#!/bin/bash
cd "$(dirname "$0")"
pip install -r requirements.txt -q
DEMO_REPO_PATH="../buggy-demo" python main.py
