# stories.txt را به app/stories-data.js و story/lines.txt تبدیل می‌کند
import json,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
out,lines,cur,n=[],[],None,0
for l in (root/'story/stories.txt').read_text().split('\n'):
    if not l: continue
    p=l.split('|')
    if l.startswith('#'):
        i=int(p[0][1:]);old={2:('🚂','دستور'),3:('✍️','نشانه‌گذاری'),4:('🧲','علوم'),5:('🗺️','اجتماعی'),6:('🎂','ریاضی')}
        icon,sub=p[2:4] if len(p)>3 else old[i]
        cur={'id':i,'name':p[1],'icon':icon,'sub':sub,'lines':[]};out.append(cur);n=0
    elif p[0]=='?': cur['lines'].append(p)
    else:
        n+=1;k=f"{cur['id']}-{n}";cur['lines'].append([p[0],p[1],p[2],k]);lines.append(f'{k}|{p[0]}|{p[2]}')
(root/'app/stories-data.js').write_text('const STORIES='+json.dumps(out,ensure_ascii=False)+';\n')
f=root/'story/lines.txt'
first=[x for x in f.read_text().split('\n') if x and '-' not in x.split('|')[0]]
f.write_text('\n'.join(first+lines)+'\n')
