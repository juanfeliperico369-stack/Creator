#!/bin/sh
# Compila y firma APK y AAB con la llave de llave-privada/ (que no está en git).
set -e
cd "$(dirname "$0")/.."
. ./llave-privada/claves.txt
export GE_LLAVE="$PWD/llave-privada/existence.jks" GE_ALIAS GE_CLAVE
node tools/construir.mjs
cd android && "${GRADLE:-gradle}" -q :app:assembleRelease :app:bundleRelease
cd .. && V=$(node -p "require('./package.json').version")
cp android/app/build/outputs/apk/release/app-release.apk "dist/God-of-the-Existence-$V.apk"
cp android/app/build/outputs/bundle/release/app-release.aab "dist/God-of-the-Existence-$V.aab"
ls -l dist/*.apk dist/*.aab
