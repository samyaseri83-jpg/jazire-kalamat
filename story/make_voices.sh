# صدای دخترانه‌ی ماشینی (مدل Mana برای Piper، مجوز MIT)، کمی زیرتر تا بچگانه شود
set -e
pip install -q piper-tts
u=https://huggingface.co/omid3098/dio-piper-fa/resolve/main/fa_IR-dio-piper-fa.onnx
curl -sfL "$u" -o /tmp/g.onnx; curl -sfL "$u.json" -o /tmp/g.onnx.json
mkdir -p story/voices
while IFS='|' read -r id who text; do
  [ -f story/voices/$id.mp3 ] && [[ $id == *-* ]] && [ "${id%%-*}" -ge 7 ] && continue
  s=$(grep -m1 "^$id|" story/spoken.txt | cut -d'|' -f2- || true); [ -n "$s" ] && text=$s
  [[ $id == e* ]] && [ -f story/voices/$id.mp3 ] && continue
  case $who in
    h) p=1.22; e='' ;;
    u) p=1.34; e='' ;;
    o) p=1.10; e=',aecho=0.8:0.7:40:0.2' ;;
  esac
  echo "$text" | piper -m /tmp/g.onnx -f /tmp/v.wav
  ffmpeg -y -loglevel error -i /tmp/v.wav -af "aresample=22050,asetrate=22050*$p,aresample=22050,atempo=$(python3 -c "print(1.02/$p)")$e,loudnorm" -ar 22050 -ac 1 -b:a 56k story/voices/$id.mp3 </dev/null
done < <(cat story/lines.txt story/spell.txt)
