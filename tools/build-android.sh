#!/usr/bin/env bash
# APK oficial local. O comando OFS direto continua disponível para desenvolvimento.
set -euo pipefail
cd "$(dirname "$0")/.."
export ANDROID_SDK="${ANDROID_SDK:-${ANDROID_HOME:-$HOME/Arquivos/sdk_android}}"
export OFS_ANDROID_BUILD="$PWD/build/android"
dest="$OFS_ANDROID_BUILD/seadrawing-android-arm64.apk"
if [[ ${1:-} == debug ]]; then
    dest="$OFS_ANDROID_BUILD/seadrawing-debug.apk"
    shift
fi
mkdir -p "$OFS_ANDROID_BUILD"
"${OFS_HOME:+$OFS_HOME/}ofs" build --target android seadrawing.oal -o "$OFS_ANDROID_BUILD/base.apk"
tools/package-android.sh "$OFS_ANDROID_BUILD/unsigned.apk"
if [[ $dest == */seadrawing-debug.apk ]]; then
    signer=$(find "$ANDROID_SDK/build-tools" -mindepth 2 -maxdepth 2 -name apksigner | sort -V | tail -1)
    ks="$HOME/.android/debug.keystore"
    [[ -f "$ks" ]] || ks="${XDG_CACHE_HOME:-$HOME/.cache}/ofs/android/debug.keystore"
    "$signer" sign --ks "$ks" --ks-pass pass:android --ks-key-alias androiddebugkey --out "$dest" "$OFS_ANDROID_BUILD/unsigned.apk"
else
    tools/sign-android.sh "$OFS_ANDROID_BUILD/unsigned.apk" "$dest"
fi
echo "APK: $dest"
if [[ ${1:-} == install ]]; then
    adb="$ANDROID_SDK/platform-tools/adb"
    [[ -x "$adb" ]] || adb=adb
    "$adb" install -r "$dest"
    "$adb" shell am start -n com.samwns.seadrawing/.StudioActivity
fi
