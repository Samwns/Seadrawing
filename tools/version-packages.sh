#!/usr/bin/env bash
# Mantenha os nomes estáveis usados por releases/latest/download e pelo atualizador.
set -euo pipefail
src=${1:?diretório de entrada}
dest=${2:?diretório final}
version=$(cat VERSION)
[[ $version =~ ^[0-9]+(\.[0-9]+){2,3}$ ]] || exit 1
mkdir -p "$dest"
for file in "$src"/seadrawing-{linux-x86_64,windows-x64,android-arm64}*; do
    [[ -f $file ]] || continue
    name=${file##*/}
    case "$name" in
        seadrawing-android-arm64.apk) : ;;
        seadrawing-windows-x64.exe|seadrawing-windows-x64.zip) : ;;
        seadrawing-linux-x86_64|seadrawing-linux-x86_64.tar.gz|seadrawing-linux-x86_64.AppImage|seadrawing-linux-x86_64.deb) : ;;
        *) continue ;;
    esac

    cp -p "$file" "$dest/Seadrawing-v$version-${name#seadrawing-}"
done
