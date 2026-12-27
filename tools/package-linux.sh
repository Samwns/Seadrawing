#!/bin/sh
# Usage: tools/package-linux.sh <verified AppImage x86_64 type 2 runtime> [output dir] [executable]
set -eu
cd "$(dirname "$0")/.."
runtime=${1:?Supply the AppImage type 2 runtime}
out=${2:-build/dist}
version=$(cat VERSION)
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
app=$tmp/AppDir
deb=$tmp/deb
name=seadrawing-linux-x86_64
install -Dm755 "${3:-build/seadrawing-oal}" "$app/seadrawing"
cp -r assets CHANGELOG.md "$app/"
cp assets/icon_512.png "$app/seadrawing.png"
ln -s seadrawing.png "$app/.DirIcon"
cat >"$app/seadrawing.desktop" <<DESKTOP
[Desktop Entry]
Name=Seadrawing
Type=Application
Exec=seadrawing
Icon=seadrawing
Categories=Graphics;2DGraphics;RasterGraphics;
Terminal=false
DESKTOP
cat >"$app/AppRun" <<'RUN'
#!/bin/sh
cd "${APPDIR:-$(dirname "$0")}" || exit 1
exec ./seadrawing "$@"
RUN
chmod 755 "$app/AppRun"
mksquashfs "$app" "$tmp/fs" -noappend -all-root -no-progress -comp gzip >/dev/null
cat "$runtime" "$tmp/fs" >"$tmp/$name.AppImage"
chmod 755 "$tmp/$name.AppImage"
mv "$tmp/$name.AppImage" "$out/"
mkdir -p "$deb/DEBIAN" "$deb/usr/lib/seadrawing" "$deb/usr/bin"
cp -r "$app/seadrawing" "$app/assets" "$deb/usr/lib/seadrawing/"
install -Dm644 "$app/seadrawing.desktop" "$deb/usr/share/applications/seadrawing.desktop"
install -Dm644 "$app/seadrawing.png" "$deb/usr/share/icons/hicolor/512x512/apps/seadrawing.png"
cat >"$deb/usr/bin/seadrawing" <<'RUN'
#!/bin/sh
cd /usr/lib/seadrawing || exit 1
exec ./seadrawing "$@"
RUN
chmod 755 "$deb/usr/bin/seadrawing"
cat >"$deb/DEBIAN/control" <<CONTROL
Package: seadrawing
Version: $version
Architecture: amd64
Section: graphics
Priority: optional
Maintainer: Samwns <Samwns@users.noreply.github.com>
Depends: libc6 (>= 2.38), libx11-6
Recommends: libxi6, libwayland-client0, xclip, wl-clipboard, curl, libnotify-bin, packagekit-tools
Description: Digital painting and pixel art with layers and timelapse
CONTROL
dpkg-deb --root-owner-group --build "$deb" "$out/$name.deb"
install -m755 "$app/seadrawing" "$out/$name"
mkdir "$tmp/Seadrawing"
cp -r "$app/seadrawing" assets CHANGELOG.md "$tmp/Seadrawing/"
tar -C "$tmp" -czf "$out/$name.tar.gz" Seadrawing
