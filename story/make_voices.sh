# صداهای موقت داستان با Piper (بعداً با صدای خانواده عوض می‌شوند)
set -e
pip install -q piper-tts
for m in amir ganji gyro; do python -m piper.download_voices fa_IR-$m-medium; done
mkdir -p story/voices
while IFS='|' read -r id who text; do
  case $who in
    h) m=amir;  f='anull' ;;
    u) m=ganji; f='asetrate=22050*1.32,atempo=0.82,aresample=22050' ;;
    o) m=gyro;  f='asetrate=22050*0.76,atempo=1.22,aresample=22050,aecho=0.8:0.7:40:0.25' ;;
  esac
  echo "$text" | piper -m fa_IR-$m-medium -f /tmp/$id.wav
  ffmpeg -y -loglevel error -i /tmp/$id.wav -af "$f,loudnorm" -ar 22050 -ac 1 -b:a 64k story/voices/$id.mp3
done < story/lines.txt
