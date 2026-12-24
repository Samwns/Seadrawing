#!/usr/bin/env bash
# APK oficial local. O comando OFS direto continua disponível para desenvolvimento.
set -euo pipefail
cd "$(dirname "$0")/.."
export ANDROID_SDK="${ANDROID_SDK:-${ANDROID_HOME:-$HOME/Arquivos/sdk_android}}"
export OFS_ANDROID_BUILD="$PWD/build/android"
dest="$OFS_ANDROID_BUILD/seadrawing-android-arm64.apk"
mkdir -p "$OFS_ANDROID_BUILD"
"${OFS_HOME:+$OFS_HOME/}ofs" build --target android seadrawing.oal -o "$OFS_ANDROID_BUILD/seadrawing-debug.apk"
tools/sign-android.sh "$OFS_ANDROID_BUILD/seadrawing-debug.apk" "$dest"
echo "APK: $dest"
if [[ ${1:-} == install ]]; then
    adb="$ANDROID_SDK/platform-tools/adb"
    [[ -x "$adb" ]] || adb=adb
    "$adb" install -r "$dest"
    "$adb" shell am start -n com.samwns.seadrawing/android.app.NativeActivity
fi
