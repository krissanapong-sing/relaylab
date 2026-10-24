from pathlib import Path
import xml.etree.ElementTree as E
import json
root=Path(r'C:\Program Files\WindowsApps\12954MordiaStudio.Simurelay_3.0.9.0_x64__03bdcghb6cfnp\Assets\Icons')
out={}
def tag(n):return n.tag.split('}')[-1]
for f in root.glob('*.svg'):
    if f.stem in ['icon','icon_1024','icon 1024','breaker','motor']:continue
    tree=E.parse(f).getroot()
    metadata=next((e for e in tree if tag(e)=='metadata'),None)
    if metadata is None:continue
    info=next((e for e in metadata if tag(e)=='info'),None)
    if info is None:continue
    nodes=[];frames=[];contacts=[]
    for e in metadata:
        if tag(e)=='nodes':nodes.append({'id':e.get('id','0'),'nodes':[dict(n.attrib) for n in e if tag(n)=='node']})
        if tag(e)=='frames':frames.append({'id':e.get('id','0'),'frames':[{'id':fr.get('id','0'),'paths':[dict(p.attrib) for p in fr]} for fr in e]})
        if tag(e)=='contacts':contacts=[dict(n.attrib) for n in e]
    shapes={}
    for e in tree.iter():
        if e.get('id') and tag(e) in ['path','rect','circle','ellipse','line','polyline','polygon','text','g']:
            attrs={k:v for k,v in e.attrib.items() if k in ['d','x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','width','height','points','transform']}
            styles=dict(item.split(':',1) for item in e.get('style','').split(';') if ':' in item)
            styles={k:v for k,v in styles.items() if k in ['stroke-width','stroke-linejoin','stroke-linecap','stroke-dasharray','stroke-miterlimit','fill-rule','clip-rule','opacity','fill-opacity','stroke-opacity']}
            shapes[e.get('id')]={'tag':tag(e),'attrs':attrs,'styles':styles}
    out[f.stem]={'info':dict(info.attrib),'viewBox':tree.get('viewBox'),'nodes':nodes,'contacts':contacts,'frames':frames,'shapes':shapes}
dest=Path('dist/reference-symbols.json');dest.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
Path('dist/reference-symbols.js').write_text('export const referenceSymbols='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print(json.dumps({'files':len(out),'bytes':dest.stat().st_size,'types':{k:v['info']['name'] for k,v in out.items()}},ensure_ascii=False))
