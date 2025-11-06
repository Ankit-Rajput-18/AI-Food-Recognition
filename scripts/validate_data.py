import json, os, sys

BASE = 'backend/data'
files = ['food_classes.json','ingredients.json','recipes.json']

def load(p):
    with open(p,'r',encoding='utf-8') as f:
        return json.load(f)

def main():
    for f in files:
        p = os.path.join(BASE, f)
        if not os.path.exists(p):
            print(f'[MISS] {p}')
            continue
        try:
            data = load(p)
            size = len(next(iter(data.values()))) if isinstance(data,dict) else len(data)
            print(f'[OK] {f}: keys={list(data.keys()) if isinstance(data,dict) else "list"} size≈{size}')
        except Exception as e:
            print(f'[ERR] {f}: {e}')
            sys.exit(1)
    print('Validation complete.')
if __name__ == '__main__':
    main()
