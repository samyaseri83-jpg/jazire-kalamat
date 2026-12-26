# صدای ماشینی (مدل Mana برای Piper، مجوز MIT). بدون asetrate که نویز و اعوجاج می‌ساخت.
# اگر فایل ضبط خانواده در story/recorded/<id>.mp3 باشد، همان استفاده می‌شود.
set -e
pip install -q piper-tts
u=https://huggingface.co/omid3098/dio-piper-fa/resolve/main/fa_IR-dio-piper-fa.onnx
curl -sfL "$u" -o /tmp/g.onnx; curl -sfL "$u.json" -o /tmp/g.onnx.json
mkdir -p story/voices
while IFS='|' read -r id who text; do
  [ -f story/recorded/$id.mp3 ] && { cp story/recorded/$id.mp3 story/voices/$id.mp3; continue; }
  s=$(grep -m1 "^$id|" story/spoken.txt | cut -d'|' -f2- || true); [ -n "$s" ] && text=$s
  p=1.0; e=''; len=1.05
  case $who in
    u) p=1.04 ;;
    o) p=0.88; e=',aecho=0.8:0.6:35:0.15' ;;
  esac
  [[ $id == e* ]] && len=1.25
  echo "$text" | piper -m /tmp/g.onnx --length-scale $len --noise-scale 0.45 --noise-w-scale 0.6 --sentence-silence 0.45 -f /tmp/v.wav
  ffmpeg -y -loglevel error -i /tmp/v.wav -af "highpass=f=70,afftdn=nr=8:nf=-40,rubberband=pitch=$p:formant=preserved$e,loudnorm=I=-16:TP=-2,adelay=120,apad=pad_dur=0.15" -ar 22050 -ac 1 -b:a 64k story/voices/$id.mp3 </dev/null
done < <(cat story/lines.txt story/spell.txt)
