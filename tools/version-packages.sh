#!/usr/bin/env bash
# Copie apenas os sete pacotes de distribuição, todos com a versão do projeto.
set -euo pipefail
src=${1:?diretório de entrada}
dest=${2:?diretório final}
version=$(cat VERSION)
[[ $version =~ ^[0-9]+(\.[0-9]+){2,4}(-rc[1-9][0-9]*)?$ ]] || exit 1
mkdir -p "$dest"
for suffix in android-arm64.apk windows-x64-setup.exe windows-x64-portable.exe linux-x86_64{,.tar.gz,.AppImage,.deb}; do
    cp -p "$src/seadrawing-$suffix" "$dest/Seadrawing-v$version-$suffix"
done
