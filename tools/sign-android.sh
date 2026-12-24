#!/usr/bin/env bash
# Assina uma cópia e só substitui o destino depois de verificar a identidade.
set -euo pipefail
umask 077
input=${1:?Informe o APK de entrada}
output=${2:?Informe o APK de destino}
expected=29922eb035c1659146c5a3efec1a2f13be42b8c4bf45225d61ea2085feab8475
sdk=${ANDROID_SDK:-${ANDROID_HOME:-"$HOME/Arquivos/sdk_android"}}
signer=$(find "$sdk/build-tools" -mindepth 2 -maxdepth 2 -name apksigner | sort -V | tail -1)
[[ -x "$signer" ]] || { echo "apksigner ausente em $sdk/build-tools" >&2; exit 1; }
mkdir -p "$(dirname "$output")"
work=$(mktemp -d "$(dirname "$output")/.sign-XXXXXXXX")
trap 'rm -r -- "$work"' EXIT
ks="$HOME/.local/share/seadrawing-signing/release.p12"
pw="$HOME/.config/seadrawing-signing/store.pass"
if [[ ${GITHUB_ACTIONS:-} == true ]]; then
    ks="$work/release.p12"
    pw="$work/store.pass"
    printf '%s' "${SEADRAWING_ANDROID_KEYSTORE_B64:?}" | base64 --decode >"$ks"
    printf '%s\n' "${SEADRAWING_ANDROID_STORE_PASSWORD:?}" >"$pw"
    unset SEADRAWING_ANDROID_KEYSTORE_B64 SEADRAWING_ANDROID_STORE_PASSWORD
fi
[[ -s "$ks" && -s "$pw" ]] || { echo 'Chave de publicação ou senha ausente.' >&2; exit 1; }
"$signer" sign --ks "$ks" --ks-key-alias seadrawing --ks-pass "file:$pw" \
    --v4-signing-enabled false --out "$work/signed.apk" "$input"
report=$("$signer" verify --print-certs "$work/signed.apk")
actual=$(awk '/certificate SHA-256 digest:/ {print $NF}' <<<"$report" | sort -u)
[[ "$actual" == "$expected" ]] || { echo 'Certificado de assinatura inesperado.' >&2; exit 1; }
echo "Seadrawing Android SHA-256: $actual"
chmod 644 "$work/signed.apk"
mv "$work/signed.apk" "$output"
