#!/bin/sh
# Gera build/fmt/: a mesma imagem em todos os formatos de leitura + referencias
# RGBA do ImageMagick, para tests/format_test.ofs. Precisa do `magick`.
set -e
F="$(dirname "$0")/../build/fmt"
rm -rf "$F"; mkdir -p "$F"; cd "$F"
magick -size 97x61 gradient:'#ff2050-#2060ff' \( -size 97x61 radial-gradient:white-black \) -alpha off \
  -compose CopyOpacity -composite -fill yellow -draw 'circle 30,30 30,10' -depth 8 PNG32:src.png
magick src.png -background white -alpha remove -depth 8 opaque.png
magick src.png a.png
magick opaque.png -quality 90 a.jpg
magick src.png a.gif
magick opaque.png -type truecolor a24.bmp
magick src.png -define bmp:format=bmp4 -type truecoloralpha a32.bmp
magick opaque.png -colors 200 -type palette BMP3:a8.bmp
magick src.png -compress none a.tga
magick src.png -compress rle arle.tga
magick src.png a.qoi
magick opaque.png -depth 8 a.ppm
magick opaque.png -colorspace gray -depth 8 a.pgm
magick src.png -resize 48x48! a.ico
magick src.png -depth 8 -compress none a.tif
magick src.png -depth 8 -compress lzw a_lzw.tif
magick src.png -depth 8 -compress rle a_pb.tif
magick opaque.png -depth 8 -compress lzw -define tiff:predictor=2 a_pred.tif
magick src.png -depth 8 \( opaque.png -resize 50% \) a.psd
magick src.png -define webp:lossless=true a.webp
for f in a.png a.jpg a.gif a24.bmp a32.bmp a8.bmp a.tga arle.tga a.qoi a.ppm a.pgm a.ico a.tif a_lzw.tif a_pb.tif a_pred.tif a.webp; do
  magick "${f}[0]" -depth 8 "RGBA:${f}.rgba"
done
# referencia do PSD: a leitura do proprio ImageMagick (composta misturada com
# branco, como no padrao PSD; o ImageMagick grava sem misturar, por isso a cor
# dos pixels semitransparentes muda na ida e volta dele)
magick "a.psd[0]" -depth 8 RGBA:a.psd.rgba
