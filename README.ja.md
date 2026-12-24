<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>ネイティブ・デジタルペイント＆ドローイングスタジオ</b><br>
<a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0) で書かれたクロスプラットフォーム描画スタジオ（Linux + Windows デスクトップ + Android スマホ＆タブレット APK）</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="最新リリース"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="ダウンロード数"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>最新リリースをダウンロード</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>すべてのリリース</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><b>Auto-Release CI</b></a>
</p>

---

## ダウンロード（Releases）

**Linux**・**Windows**・**Android** 向けビルド済みバイナリは [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases)（[**最新リリース**](https://github.com/Samwns/Seadrawing/releases/latest)）で公開しています：

| プラットフォーム | 直接ダウンロード（最新版） |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **チェックサム** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## 個人開発を支援する

ツールやコンパイラ、プロジェクトが役に立ったら、独立開発を支援していただけると嬉しいです：

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## ビルドと実行

**OFS 3.0+**（`ofs` + `ofscc`）が必要です。

```sh
ofs run main.ofs                                                  # Linux デスクトップ版を直接実行
ofs build main.ofs -o seadrawing                                  # Linux デスクトップ実行ファイルをビルド
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe) をビルド
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK をビルド
ofs run tests/core_test.ofs                                       # コア単体テストを実行
```

## ロードマップ（v0.4.0 — 全項目完了）

- [x] 14 合成モード・アルファロック・マルチスレッド合成（`plume`）対応のレイヤーシステム
- [x] Kubelka-Munk 物理混色＆サブピクセルアンチエイリアスブラシエンジン
- [x] Linux（Wayland/X11）・Windows（Win32）・Android タブレット＆スマホ向けハイブリッド UI
- [x] キャンバス上での OS カーソル非表示＆プロ向けナビゲーション（`Z` ズーム・中クリック/`Space` パン・`Ctrl+Z`）
- [x] **Windows**（`WM_POINTER`）・**Linux**（`XInput2` + `evdev`）・**Android**（`AMotionEvent`）でのハードウェア筆圧・傾き・消しゴム対応
- [x] 完全な選択範囲システム＆システム画像クリップボード連携（`wl-copy`/`xclip`/Win32 `CF_DIB`）
- [x] フィルターのリアルタイム Before/After プレビュー・Smart Patch コンテンツ対応インペインティング・Lanczos3 リサイズ
- [x] ネイティブ WebP Lossless（VP8L）コーデック・可変 CFF2 フォント＆カラー絵文字（`COLR v0/v1`・`CPAL`・`CBDT`）
- [x] 滑らかな本物のタイムラプス（30 FPS MP4 / GIF89a）・自動リリース（Linux / Windows / Android）・アプリ内更新＆6 言語対応
