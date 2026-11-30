#!/usr/bin/env python3
import json, glob, sys, os
base = os.path.dirname(os.path.dirname(__file__))
manifests = glob.glob(os.path.join(base, 'manifests', '*.json'))
ok = True
ids = {}
for path in manifests:
    with open(path) as f:
        data = json.load(f)
    items = data.get('items', [])
    for it in items:
        iid = it.get('id')
        if not iid:
            print(f'ERROR missing id in {path}')
            ok = False
            continue
        if iid in ids:
            print(f'ERROR duplicate id {iid} in {path} and {ids[iid]}')
            ok = False
        ids[iid] = path
        for k in ['name','url','status']:
            if not it.get(k):
                print(f'ERROR {iid} missing {k} in {path}')
                ok = False
print(f'Validated {len(ids)} items from {len(manifests)} manifests')
sys.exit(0 if ok else 1)
