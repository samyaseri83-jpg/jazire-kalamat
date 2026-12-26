# نمونه‌ی صداها برای انتخاب؛ بدون تغییر زیر و بمی
pip install -q piper-tts; mkdir -p story/samples
T="اِجازه. با اِجازه‌یِ مُعَلِّم وارِد شُدَم. صُبح. صُبح زود بیدار شُدَم. خواهَر. خواهَرَم نَقّاشی می‌کِشَد."
mk(){ curl -sfL "$2" -o /tmp/m.onnx && curl -sfL "$2.json" -o /tmp/m.onnx.json || { echo "missing $1"; return; }
 echo "$T" | piper -m /tmp/m.onnx --sentence-silence 0.6 -f /tmp/s.wav && ffmpeg -y -loglevel error -i /tmp/s.wav -ac 1 -b:a 128k story/samples/$1.mp3 </dev/null; }
mk 1-mana https://huggingface.co/omid3098/dio-piper-fa/resolve/main/fa_IR-dio-piper-fa.onnx
n=2; for v in amir ganji ganji_adabi gyro reza_ibrahim; do mk $n-$v https://huggingface.co/rhasspy/piper-voices/resolve/main/fa/fa_IR/$v/medium/fa_IR-$v-medium.onnx; n=$((n+1)); done
ls story/samples
