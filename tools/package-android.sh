#!/usr/bin/env bash
# O OFS gera a biblioteca nativa, os recursos e as classes de entrada para o D8.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk=${ANDROID_SDK:-${ANDROID_HOME:-$HOME/Arquivos/sdk_android}}
out=${OFS_ANDROID_BUILD:-$PWD/build/android}
dest=$(realpath -m "${1:?APK de saída}")
bt=$(find "$sdk/build-tools" -mindepth 2 -maxdepth 2 -name d8 | sort -V | tail -1)
bt=$(dirname "$bt")
jar=$(find "$sdk/platforms" -name android.jar | grep -E '/android-[0-9]+/android.jar$' | sort -V | tail -1)
work=$(mktemp -d "$out/package-XXXXXXXX")
trap 'rm -r -- "$work"' EXIT
mkdir "$work/classes"
"${OFS_HOME:+$OFS_HOME/}ofs" build tools/android_entries.ofs -o "$work/entries"
OFS_ANDROID_CLASSES="$work/classes" "$work/entries"
"$bt/d8" --min-api 26 --lib "$jar" --output "$work" "$work/classes/"*.class
"$bt/aapt2" compile --dir src/android/res -o "$work/notification.zip"
sed -e 's/android:hasCode="false"/android:hasCode="true"/' \
    -e 's/android:name="android.app.NativeActivity"/android:name=".StudioActivity"/' \
    -e '/<\/application>/i\        <activity android:name=".LayerPicker" android:exported="false" android:configChanges="orientation|screenSize|keyboardHidden" android:theme="@android:style/Theme.Material.NoActionBar" />' \
    -e '/<\/application>/i\        <provider android:name=".ImageClipboard" android:authorities="com.samwns.seadrawing.clipboard" android:exported="false" android:grantUriPermissions="true" />' \
    -e '/<\/application>/i\        <service android:name=".UpdateJob" android:exported="true" android:permission="android.permission.BIND_JOB_SERVICE" />' \
    "$out/AndroidManifest.xml" >"$work/AndroidManifest.xml"
grep -q 'android:name=".StudioActivity"' "$work/AndroidManifest.xml"
"$bt/aapt2" link -o "$work/app.apk" --manifest "$work/AndroidManifest.xml" -I "$jar" "$out/res.zip" "$work/notification.zip"
(cd "$work" && zip -q app.apk classes.dex)
# Empacota apenas assets realmente lidos em tempo de execucao no Android:
# os SVGs usados no seadrawing.oal ja sao embutidos no binario pelo oalc (oal.svg_add),
# assets/icons/ e icon_64.png sao exclusivos do desktop X11, e o icone do launcher ja
# vai compilado em res/mipmap/ic_launcher.png.
cp -a "$out/assets" "$work/assets"
rm -rf "$work/assets/icons" "$work/assets/icon_64.png"
rm -f "$work/assets/"*.svg
if [[ -f "$work/assets/icon_crop.png" ]]; then
    rm -f "$work/assets/icon_512.png"
fi
(cd "$work" && zip -qr "$work/app.apk" assets)
# Remove .symtab/.strtab/debug mortos do .so sem tocar .dynsym (JNI/NativeActivity)
# e preserva copia sem strip em $out/apk/lib para depuracao local.
cp -a "$out/apk/lib" "$work/lib"
stripper=$(find "$sdk/ndk" -path '*/toolchains/llvm/prebuilt/*/bin/llvm-strip' 2>/dev/null | sort -V | tail -1 || true)
[[ -x "${stripper:-}" ]] || stripper=$(command -v llvm-strip || true)
if [[ -x "${stripper:-}" ]]; then
    find "$work/lib" -name '*.so' -exec "$stripper" --strip-unneeded {} +
fi
(cd "$work" && zip -q -0 -r "$work/app.apk" lib)
"$bt/zipalign" -f -P 16 4 "$work/app.apk" "$dest"

# Validate the APK itself. Network-constrained jobs require ACCESS_NETWORK_STATE
# on Android 14+ and persisted jobs require RECEIVE_BOOT_COMPLETED.
permissions=$("$bt/aapt2" dump permissions "$dest")
for required in INTERNET ACCESS_NETWORK_STATE POST_NOTIFICATIONS RECEIVE_BOOT_COMPLETED; do
    grep -Fq "name='android.permission.$required'" <<<"$permissions" || {
        echo "APK sem android.permission.$required" >&2
        exit 1
    }
done
