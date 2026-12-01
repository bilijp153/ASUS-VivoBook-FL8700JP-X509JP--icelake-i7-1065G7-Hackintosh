<div align="center">

# ASUS VivoBook Hackintosh

**FL8700JP / X509JP · Intel Core i7-1065G7 · Ice Lake**

將 macOS 帶到 VivoBook。

一套專為 ASUS VivoBook 打造的 OpenCore EFI 與 macOS 適配專案。

[![EFI Release](https://img.shields.io/badge/EFI-v2.7-2563eb?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
[![OpenCore](https://img.shields.io/badge/OpenCore-1.0.8-6366f1?style=for-the-badge)](https://github.com/acidanthera/OpenCorePkg)
[![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-7c3aed?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)

[<strong>專案網站 / 下載中心 ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)
&nbsp; · &nbsp;
[<strong>完整安裝與維護指南 ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)
&nbsp; · &nbsp;
[版本與更新紀錄](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)

[简体中文](./README.md) · [繁體中文](./README_繁體中文.md) · [English](./README_en.md)

</div>

---

<div align="center">
  <img src="./机型效果图/computer1.png" width="88%" alt="ASUS VivoBook 執行 macOS">
</div>

## 裝置概覽

| 項目 | 配置 |
|:--|:--|
| 筆記型電腦 | ASUS VivoBook FL8700JP / X509JP |
| CPU | Intel Core i7-1065G7 · Ice Lake |
| 內顯 | Intel Iris Plus Graphics G7 |
| 獨顯 | NVIDIA GeForce MX330 |
| 音訊 | Realtek ALC256 |
| Wi-Fi | Intel Wireless-AC 9461 |
| Bluetooth | Intel Bluetooth |
| 觸控板 | ELAN1200 |
| Bootloader | OpenCore 1.0.8 |

## EFI 下載

| macOS | EFI 套件 |
|:--|:--|
| Catalina / Big Sur | [EFI-for-Catalina-BigSur.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Catalina-BigSur.zip) |
| Monterey | [EFI-for-Monterey.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Monterey.zip) |
| Ventura / Sonoma | [EFI-for-Ventura-Sonoma.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | [EFI-for-Serquoia.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Serquoia.zip) |
| Tahoe 26 | [EFI-for-Tahoe.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Tahoe.zip) |

## v2.7 更新內容\n\n- 修復喇叭音量偏小的問題。\n- 透過 [ForbiddenItlwm](https://github.com/retropineaple/ForbiddenItlwm) 支援 AirDrop，僅適用 macOS 14.x–26.x。\n- 優化 Tahoe 版本的 OpenCore 圖示。\n- 優化 USB 定制。\n- OpenCore 升級至 1.0.8。\n\n## 相容性速覽

| 元件 | 狀態 | 備註 |
|:--|:--:|:--|
| Intel Iris Plus G7 | 部分可用 | HDMI 輸出存在限制 |
| NVIDIA MX330 | 不支援 | 已在設定中停用 |
| Realtek ALC256 | 可用 | 以實際輸入與輸出測試為準 |
| Intel Wi-Fi 9461 | 部分可用 | macOS 14.x–26.x 可透過 ForbiddenItlwm 使用 AirDrop |
| Intel Bluetooth | 可用 | 以實際連線情況為準 |
| ELAN1200 | 已知問題 | 偶爾無回應 |
| USB-C | 部分可用 | 不支援視訊輸出 |

## 文件與支援

- **[專案網站](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)**：專案介紹、裝置展示、EFI 下載與相容性速覽。
- **[完整安裝指南](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)**：BIOS、安裝準備、ACPI / EDID、安裝步驟、EFI 結構、雙系統與故障排除。
- **[版本與更新紀錄](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)**：所有 EFI 版本與更新紀錄。
- **[鳴謝與聯絡方式](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/about.html)**：專案團隊、聯絡方式與特別鳴謝。
- **[常見問題](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/faq.html)**：依關鍵字搜尋安裝與故障排除解答。
- **[Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues)**：問題回報與交流。

> 安裝、分割磁碟與系統升級前，務必備份重要資料與 EFI。請自行產生並妥善保管 SMBIOS 資訊。Hackintosh 並非 Apple 官方支援方案，請透過合法管道取得 macOS 安裝資源。

<div align="center">

**MADE FOR VIVOBOOK · POWERED BY OPENCORE**

[![Star this project](https://img.shields.io/badge/STAR%20THIS%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh)

</div>