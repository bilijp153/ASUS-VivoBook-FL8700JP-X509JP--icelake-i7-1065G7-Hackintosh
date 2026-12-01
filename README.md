<div align="center">

# ASUS VivoBook Hackintosh

**FL8700JP / X509JP · Intel Core i7-1065G7 · Ice Lake**

把 macOS 带到 VivoBook。

一套面向 ASUS VivoBook 的 OpenCore EFI 与 macOS 适配项目。

[![EFI Release](https://img.shields.io/badge/EFI-v2.7-2563eb?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
[![OpenCore](https://img.shields.io/badge/OpenCore-1.0.8-6366f1?style=for-the-badge)](https://github.com/acidanthera/OpenCorePkg)
[![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-7c3aed?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)

[<strong>项目网站 / 下载中心 ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)
&nbsp; · &nbsp;
[<strong>完整安装与维护指南 ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)
&nbsp; · &nbsp;
[版本与更新记录](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)

[简体中文](./README.md) · [繁體中文](./README_繁體中文.md) · [English](./README_en.md)

</div>

---

<div align="center">
  <img src="./机型效果图/computer1.png" width="88%" alt="ASUS VivoBook running macOS">
</div>

## 设备概览

| 项目 | 配置 |
|:--|:--|
| 笔记本 | ASUS VivoBook FL8700JP / X509JP |
| CPU | Intel Core i7-1065G7 · Ice Lake |
| 核显 | Intel Iris Plus Graphics G7 |
| 独显 | NVIDIA GeForce MX330 |
| 音频 | Realtek ALC256 |
| Wi-Fi | Intel Wireless-AC 9461 |
| Bluetooth | Intel Bluetooth |
| 触控板 | ELAN1200 |
| Bootloader | OpenCore 1.0.8 |

## EFI 下载

| macOS | EFI 包 |
|:--|:--|
| Catalina / Big Sur | [EFI-for-Catalina-BigSur.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Catalina-BigSur.zip) |
| Monterey | [EFI-for-Monterey.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Monterey.zip) |
| Ventura / Sonoma | [EFI-for-Ventura-Sonoma.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | [EFI-for-Serquoia.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Serquoia.zip) |
| Tahoe 26 | [EFI-for-Tahoe.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Tahoe.zip) |

## v2.7 更新内容\n\n- 修复扬声器音量偏小的问题。\n- 通过 [ForbiddenItlwm](https://github.com/retropineaple/ForbiddenItlwm) 支持 AirDrop，适用 macOS 14.x–26.x。\n- 优化 Tahoe 版本的 OpenCore 图标。\n- 优化 USB 定制。\n- OpenCore 升级至 1.0.8。\n\n## 兼容性速览

| 组件 | 状态 | 备注 |
|:--|:--:|:--|
| Intel Iris Plus G7 | 部分可用 | HDMI 输出存在限制 |
| NVIDIA MX330 | 不支持 | 配置中屏蔽 |
| Realtek ALC256 | 可用 | 以实际输入输出测试为准 |
| Intel Wi-Fi 9461 | 部分可用 | macOS 14.x–26.x 可通过 ForbiddenItlwm 使用 AirDrop |
| Intel Bluetooth | 可用 | 以实际连接情况为准 |
| ELAN1200 | 已知问题 | 偶发无响应 |
| USB-C | 部分可用 | 不支持视频输出 |

## 文档与支持

- **[项目网站](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)**：项目介绍、设备展示、EFI 下载与兼容性速览。
- **[完整安装指南](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)**：BIOS、安装准备、ACPI / EDID、安装步骤、EFI 结构、双系统与故障排查。
- **[版本与更新记录](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)**：全部 EFI 版本与更新记录。
- **[鸣谢与联系方式](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/about.html)**：项目团队、联系方式与特别鸣谢。\n- **[Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues)**：问题反馈与交流。

> 安装、分区和系统升级前务必备份重要数据与 EFI。请自行生成并保管 SMBIOS 信息。Hackintosh 并非 Apple 官方支持方案，请通过合法渠道获取 macOS 安装资源。

<div align="center">

**MADE FOR VIVOBOOK · POWERED BY OPENCORE**

[![Star this project](https://img.shields.io/badge/STAR%20THIS%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh)

</div>


- **[常见问题搜索](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/faq.html)**：按关键词查找安装与故障排查答案。
