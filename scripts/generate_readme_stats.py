#!/usr/bin/env python3
import json, glob, os
base = os.path.dirname(os.path.dirname(__file__))
counts = {}
for p in glob.glob(os.path.join(base,'manifests','*.json')):
    name = os.path.basename(p).replace('.json','')
    with open(p) as f: d=json.load(f)
    counts[name] = len(d.get('items',[]))
print(counts)
