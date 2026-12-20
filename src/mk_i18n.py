import json
d={}
for line in open('i18n_ms.txt',encoding='utf8'):
    line=line.rstrip('\n')
    if ' || ' not in line: continue
    en,ms=line.split(' || ',1);d[en.strip()]=ms.strip()
open('i18n.js','w',encoding='utf8').write(open('i18n_tpl.js',encoding='utf8').read().replace('__DICT__',json.dumps(d,ensure_ascii=False)))
print(len(d),'entries')
