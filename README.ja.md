<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>ネイティブ・デジタルペイント＆ドローイングスタジオ</b><br>
<a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0) で書かれたクロスプラットフォーム描画スタジオ（Linux デスクトップ + Android スマホ＆タブレット APK）</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b>
</p>

---

## 個人開発を支援する

ツールやコンパイラ、プロジェクトが役に立ったら、独立開発を支援していただけると嬉しいです：

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## 概要

**Seadrawing** は、レイヤー合成、Kubelka-Munk 物理混色＆サブピクセルアンチエイリアスブラシ、選択範囲（マーチングアンツ・投げ縄・移動・切り取り/コピー/貼り付け）、本物の HD タイムラプス録画＆動画出力、フィルター、ベクターテキスト、`.sdraw` プロジェクトに対応した純粋 **OFS** 製ネイティブペイントスタジオです。

## 主な機能

- **ハイブリッド UI（デスクトップ + タブレット + スマホ）：** PC 版は全画面統一のフレームレス上部バー、キャンバス上での OS カーソル自動非表示（Wayland/X11）、プロ向けナビゲーション（`Z` 長押しドラッグでスクラブズーム、中クリック / `Space` でパン、ホイールズーム、右クリックでスポイト）を搭載。Android タブレットでは自動回転・タブレット専用スタジオレイアウト・筆圧ダイナミクス・パームリジェクションに対応。
- **Kubelka-Munk 物理混色＆アンチエイリアスブラシ：** サブピクセル補間と縮小スーパーサンプリングでジャギーを解消、手ブレ補正（0〜10）、ワンタップの SAI 混色ブラシを含む 11 プリセット。
- **完全な選択範囲ツール：** 矩形（`S`）・楕円・投げ縄（`L`）・自動選択（`W`）、アニメーション破線、フローティング操作バー、選択範囲のみの移動・切り取り・コピー・貼り付け、透過チェック柄への消去に対応。
- **滑らかな本物のタイムラプス＆自動リリース：** ロスレス QOI（`.sdtl`）録画、**30 FPS MP4 (H.264)** / **アニメーション GIF89a** 書き出し、GitHub Actions 自動リリース＆アプリ内アップデート確認機能。

## ビルドと実行

**OFS 3.0+**（`ofs` + `ofscc`）が必要です。

```sh
ofs run main.ofs                                                  # Linux デスクトップ版を直接実行
ofs build main.ofs -o seadrawing                                  # Linux デスクトップ実行ファイルをビルド
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK をビルド
ofs run tests/core_test.ofs                                       # コア単体テストを実行
```

## ロードマップ

- [x] 14 合成モード・アルファロック・不透明度対応のレイヤーシステム
- [x] Kubelka-Munk 物理混色＆サブピクセルアンチエイリアスブラシエンジン
- [x] Linux デスクトップ（Wayland/X11）・Android タブレット＆スマホ向けハイブリッド UI
- [x] キャンバス上での OS カーソル非表示＆プロ向けナビゲーション（`Z` ズーム・中クリック/`Space` パン）
- [x] 選択範囲システム（矩形・楕円・投げ縄・自動選択・マーチングアンツ・移動/切り取り/コピー/貼り付け）
- [x] 滑らかな本物のタイムラプス＆30 FPS MP4 / GIF89a 書き出し
- [x] GitHub Actions 自動リリース＆アプリ内アップデート確認機能（アプリ内 6 言語対応）
- [x] Windows x64 ネイティブビルド（Win32・Wine で動作確認）を自動リリースに追加
- [ ] Android `MotionEvent` / Linux XInput2 によるハードウェア筆圧・傾き対応
- [ ] システム画像クリップボード連携（`wl-copy`/`xclip`）
- [ ] マルチスレッド合成＆フィルターのリアルタイムプレビュー
- [ ] WebP コーデック・Lanczos3 リサイズ・Smart Patch インペインティング
