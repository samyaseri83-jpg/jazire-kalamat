# داستان را به یک فایل مستقل تبدیل می‌کند؛ صداها از story/voices خوانده می‌شوند
import base64,json,subprocess,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
r=lambda p:(root/p).read_text()
lines,voice={},{}
for l in r('story/lines.txt').strip().split('\n'):
    i,who,text=l.split('|')
    f=root/f'story/voices/{i}.mp3'
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)]))
    for a,b in (('شِن','شن'),('بُرادهٔ','براده‌ی'),('بُراده','براده'),('آهنرُبا','آهنربا'),('آبِ‌نمک','آب‌نمک'),('پَسَش','پسش'),('همهٔ','همه‌ی')): text=text.replace(a,b)
    lines[i]=[who,text,d];voice[i]='data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode()
js=''.join(r('app/'+n)+'\n' for n in ('art.js','extras.js','fx.js','soft.js'))
js+=f'const LINES={json.dumps(lines,ensure_ascii=False)};const VOICE={json.dumps(voice)};\n'+r('story/story.js')
html=('<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>داستان: غول قاطی‌کن</title><style>'
      +r('app/style.css')+r('story/story.css')+'</style></head><body><script>'+js+'</script></body></html>')
(root.parent/'dastan-1.html').write_text(html)
