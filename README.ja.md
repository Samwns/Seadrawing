<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>デジタルペイント＆ドローイングスタジオ</b><br>
<a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0) で書かれたクロスプラットフォーム描画スタジオ（Linux + Windows デスクトップ + Android スマホ＆タブレット APK）</p>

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
  <a href="https://samwns.github.io/Seadrawing/"><b>公式サイト</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>最新リリースをダウンロード</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>すべてのリリース</b></a> ·
  <a href="CHANGELOG.md"><b>変更履歴</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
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

## スクリーンショット（PC & Android）

| PC — スタジオ | PC — リアルタイムフィルター | Android — スタジオ | Android — ブラシ |
| :---: | :---: | :---: | :---: |
| ![PC](docs/assets/screens/pc_v34_sel2.png) | ![フィルター](docs/assets/screens/pc_v40_fx.png) | <img src="docs/assets/screens/mob_v40_studio.png" width="160" alt="Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="160" alt="ブラシ Android"> |

---

## ビルドと実行

[**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/)（`ofs` + `ofscc`）が必要です — [**OFS 公式サイト**](https://samwns.github.io/Obsidian-Fault-Script/docs/)から入手できます。

```sh
ofs run main.ofs                                                  # Linux デスクトップ版を直接実行
ofs build main.ofs -o seadrawing                                  # Linux デスクトップ実行ファイルをビルド
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe) をビルド
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK をビルド
ofs run tests/core_test.ofs                                       # コア単体テストを実行
```

## マイルストーン

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing マイルストーン">
</p>

- [x] 14 合成モード・アルファロック・マルチスレッド合成（`plume`）対応のレイヤーシステム
- [x] Kubelka-Munk 物理混色・**カスタムブラシ（`.sbrush` / `.gbr` / `.png` 出力＆読込）**・Android タッププレビュー／長押し適用（`v0.4.1`）
- [x] ハイブリッド UI・スプラッシュ画面（PC/Android）・変更履歴＆マイルストーン／支援タブ・プロジェクトフォルダ設定
- [x] キャンバス上での OS カーソル非表示＆プロ向けナビゲーション（`Z` ズーム・中クリック/`Space` パン・`Ctrl+Z`）
- [x] **Windows**（`WM_POINTER`）・**Linux**（`XInput2` + `evdev`）・**Android**（`AMotionEvent`）でのハードウェア筆圧・傾き・消しゴム対応
- [x] 完全な選択範囲システム＆システム画像クリップボード連携（`wl-copy`/`xclip`/Win32 `CF_DIB`）
- [x] フィルターのリアルタイム Before/After プレビュー・Smart Patch コンテンツ対応インペインティング・Lanczos3 リサイズ
- [x] ネイティブコーデック WebP Lossless（VP8L）・`.psd`・`.clip`・`.gif`・`.png`・可変 CFF2 フォント＆カラー絵文字
- [x] 滑らかな本物のタイムラプス（30 FPS MP4 / GIF89a）・自動リリース（Linux / Windows / Android）・アプリ内更新＆6 言語対応
- [ ] **v0.5 — 2D アニメーション:** フレームタイムライン・オニオンスキン・MP4/GIF アニメーション出力
- [ ] **v0.6 — ベクターレイヤー＆プラグイン:** 非破壊ベクター描画・カスタム拡張機能

---

## 個人開発を支援する

ツールやコンパイラ、プロジェクトが役に立ったら、独立開発を支援していただけると嬉しいです：

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)
