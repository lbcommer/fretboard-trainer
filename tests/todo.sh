#!/bin/sh
# Todas las pruebas, en paralelo. Requiere node con Playwright y Chromium, ffmpeg y curl.
# Uso: tests/todo.sh            todo
#      tests/todo.sh app        solo la app y el iPhone 15 Pro (lo habitual si no se toca el detector)
cd "$(dirname "$0")" || exit 1
mkdir -p sonidos salida
# Notas de guitarra: FluidR3_GM (CC BY 3.0), de gleitz/midi-js-soundfonts. No se guardan en el repositorio.
for g in electric_guitar_clean electric_guitar_jazz acoustic_guitar_steel; do
  [ -s sonidos/$g.js ] || { curl -sSf -o sonidos/$g.tmp "https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/$g-mp3.js" && mv sonidos/$g.tmp sonidos/$g.js; } || exit 1
done
rm -f salida/*.txt
{
  node e2e.js | sed 's/^/e2e.js /'
  for w in saf app lsaf lapp; do echo "iphone15pro.js $w"; done
  [ "$1" = app ] || for g in electric_guitar_clean electric_guitar_jazz acoustic_guitar_steel; do for sr in 44100 48000; do echo "detector.js $g $sr"; done; done
} | xargs -P "${P:-4}" -L1 sh -c 'timeout 100 node "$@" >"salida/$1${2:+_$2}${3:+_$3}.txt" 2>&1 || echo "  FALLO  $* (código $?)" >>"salida/$1${2:+_$2}${3:+_$3}.txt"' _
echo "ok: $(cat salida/*.txt | grep -c '^  ok ')"
if grep -E 'FALLO|EXC' salida/*.txt; then exit 1; else echo "sin fallos"; fi
