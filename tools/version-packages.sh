#!/usr/bin/env bash
# Mantenha os nomes estáveis usados por releases/latest/download e pelo atualizador.
set -euo pipefail
src=${1:?diretório de entrada}
dest=${2:?diretório final}
desktop=${3:-$(cat VERSION)}
android=${4:-$desktop}
windows=${5:-$desktop}
mkdir -p "$dest"
for file in "$src"/seadrawing-{linux-x86_64,windows-x64,android-arm64}*; do
    [[ -f $file ]] || continue
    name=${file##*/}
    case "$name" in
        seadrawing-android-arm64.apk) version=$android ;;
        seadrawing-windows-x64.exe|seadrawing-windows-x64.zip) version=$windows ;;
        seadrawing-linux-x86_64|seadrawing-linux-x86_64.tar.gz|seadrawing-linux-x86_64.AppImage|seadrawing-linux-x86_64.deb) version=$desktop ;;
        *) continue ;;
    esac
    [[ $version =~ ^[0-9]+(\.[0-9]+){2,3}$ ]] || exit 1
    cp -p "$file" "$dest/Seadrawing-v$version-${name#seadrawing-}"
done
