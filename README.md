<div align="center">

  <img src="./机型效果图/hackintosh-cn.png#gh-light-mode-only" width="160" alt="Hackintosh">
  <img src="./机型效果图/hackintosh-cndark.png#gh-dark-mode-only" width="160" alt="Hackintosh">

  <h1>ASUS VivoBook Hackintosh</h1>
  <h3>FL8700JP / X509JP · Intel Ice Lake</h3>
  <p>为 ASUS VivoBook FL8700JP / X509JP 定制的 OpenCore EFI 项目</p>

  <p>
    <a href="./README.md">简体中文</a> ·
    <a href="./README_繁體中文.md">繁體中文</a> ·
    <a href="./README_en.md">English</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/OpenCore-1.0.5-5965E0?style=for-the-badge&logo=apple&logoColor=white" alt="OpenCore 1.0.5">
    <img src="https://img.shields.io/badge/macOS-Tahoe%2026-111827?style=for-the-badge&logo=apple&logoColor=white" alt="macOS Tahoe">
    <img src="https://img.shields.io/badge/Release-v2.6.1-238636?style=for-the-badge" alt="Release v2.6.1">
  </p>

  <p>
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases"><strong>⬇️ 下载 EFI</strong></a>
    &nbsp; · &nbsp;
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues"><strong>问题反馈</strong></a>
    &nbsp; · &nbsp;
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh"><strong>项目源码</strong></a>
  </p>
</div>

---

## 🧭 快速导航

| 项目概览 | 硬件与兼容性 | 安装与支持 |
|:---:|:---:|:---:|
| [项目介绍](#-项目介绍) | [硬件配置](#-硬件配置与功能状态) | [安装指南](#-安装指南) |
| [版本下载](#-版本与下载) | [系统版本](#-macos-版本) | [EFI 结构](#-efi-目录结构) |
| [更新日志](#-v261-更新内容) | [已知问题](#-已知问题) | [常见问题](#-常见问题) |

---

## 🖥️ 项目介绍

本项目为 ASUS VivoBook FL8700JP / X509JP 笔记本提供定制化 OpenCore EFI，目标是在 Intel Ice Lake 平台上运行 macOS。

| 项目 | 配置 |
|---|---|
| 笔记本型号 | ASUS VivoBook FL8700JP / X509JP |
| 处理器 | Intel Core i7-1065G7 |
| 核显 | Intel Iris Plus Graphics G7 |
| 引导程序 | OpenCore |
| 当前 Release | v2.6.1 |
| 项目作者 | [@bilijp153](https://github.com/bilijp153) |

> ⚠️ 本 EFI 面向特定硬件配置。同系列设备也可能因 BIOS、屏幕、无线网卡等硬件差异而无法直接通用。使用前请先核对自己的硬件。

## 📦 版本与下载

<blockquote>
<strong>最新 Release：v2.6.1</strong><br>
请根据准备安装的 macOS 版本选择对应 EFI。不同系统版本的 EFI 不建议混用。
</blockquote>

| 下载文件 | 对应 macOS |
|---|---|
| [EFI-for-Catalina-BigSur.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) | Catalina / Big Sur |
| [EFI-for-Monterey.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) | Monterey |
| [EFI-for-Ventura-Sonoma.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) | Ventura / Sonoma |
| [EFI-for-Serquoia.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) | Sequoia |
| [EFI-for-Tahoe.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) | Tahoe 26 |

**[查看全部 Release 与历史版本 →](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)**

## ✨ v2.6.1 更新内容

- 更新 OpenCore 至 **1.0.5**
- 增加 macOS 26（Tahoe）支持
- 修复风扇转速相关问题
- 更新 Tahoe 使用的 OpenCore 图标

## 💻 硬件配置与功能状态

以下状态根据项目原有说明整理，实际表现可能受系统版本、驱动版本及硬件批次影响。

| 硬件 | 型号 / 规格 | 项目记录 |
|---|---|---|
| CPU | Intel Core i7-1065G7 | ✅ 支持 |
| 核显 | Intel Iris Plus Graphics G7 | ⚠️ HDMI 输出存在限制 |
| 独立显卡 | NVIDIA GeForce MX330 | ❌ 不支持，配置中屏蔽 |
| 声卡 | Realtek ALC256 | ✅ 支持 |
| 无线网卡 | Intel Wireless-AC 9461 | ⚠️ 隔空投送不可用 |
| 蓝牙 | Intel Bluetooth | ✅ 支持 |
| 触控板 | ELAN1200 | ⚠️ 偶发无响应 |
| USB Type-C | — | ⚠️ 不支持视频输出 |

> 表格中的状态是项目说明中的记录，不代表所有系统版本、所有设备批次都已完成验证。遇到差异请以实际测试为准。

## 🍎 macOS 版本

| macOS 版本 | 对应 EFI 包 |
|---|---|
| Catalina | Catalina / Big Sur |
| Big Sur | Catalina / Big Sur |
| Monterey | Monterey |
| Ventura | Ventura / Sonoma |
| Sonoma | Ventura / Sonoma |
| Sequoia | Sequoia |
| Tahoe 26 | Tahoe |

Release 中提供了对应版本的 EFI 压缩包，但“提供 EFI”不等于所有硬件功能均已完美支持。升级前请先备份并查看最新反馈。

---

## 🛠️ 安装指南

### 安装前准备

- 准备 USB 闪存盘及 macOS 安装介质。
- 下载与目标 macOS 版本对应的 EFI。
- 备份电脑重要数据及现有 EFI。
- 准备 EFI 挂载工具：[MountEFI](https://github.com/corpnewt/MountEFI)。
- 准备配置编辑工具：[ProperTree](https://github.com/corpnewt/ProperTree) 或 [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools)。

### BIOS 设置

项目原说明建议检查以下选项，具体菜单名称会因 BIOS 版本而不同：

| 选项 | 项目建议 |
|---|---|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（若 BIOS 提供该选项） |

修改 BIOS 前请记录原始设置，不要更改不理解的选项。

### 安装流程

~~~mermaid
flowchart TD
    A[下载对应版本 EFI] --> B[备份原有 EFI]
    B --> C[提取本机 ACPI]
    C --> D[检查并配置 EDID]
    D --> E[制作 macOS 安装 U 盘]
    E --> F[从 U 盘启动 OpenCore]
    F --> G[安装 macOS]
    G --> H[迁移 EFI 到系统分区]
    H --> I[配置并检查 SMBIOS]
~~~

### 详细步骤

1. **下载 EFI**：前往 [Releases 页面](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)，选择对应 macOS 版本。
2. **备份原始配置**：保留下载的原始压缩包，并备份当前 EFI。
3. **检查本机 ACPI**：项目原教程建议使用 [SSDTTime](https://github.com/corpnewt/SSDTTime) 提取本机 ACPI，并按实际情况生成或替换所需文件。
4. **检查屏幕 EDID**：根据本机面板读取 EDID，并核对显示配置。不要直接使用其他设备的 EDID。
5. **制作安装 U 盘**：使用可靠工具创建 macOS 安装介质，将对应 EFI 放入 U 盘的 EFI 分区。
6. **启动安装程序**：从 BIOS 启动菜单选择 U 盘，在 OpenCore 菜单中进入 macOS 安装程序。
7. **迁移 EFI**：确认系统可以正常启动后，使用 MountEFI 将 EFI 放入系统磁盘的 EFI 分区。
8. **配置 SMBIOS**：使用 ProperTree 或 OC Auxiliary Tools 检查 PlatformInfo。序列号、MLB、UUID 等信息必须自行生成，切勿照搬他人数据。

> ⚠️ ACPI、EDID 和 SMBIOS 均可能需要按本机情况调整。错误配置可能导致黑屏、无法启动或硬件功能异常。

## 🗂️ EFI 目录结构

以下为 OpenCore EFI 的常见结构示意，实际内容以各 Release 压缩包为准。

~~~text
EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── ACPI/       # ACPI 补丁与 SSDT
    ├── Drivers/    # UEFI 驱动
    ├── Kexts/      # macOS 内核扩展
    ├── Tools/      # OpenCore 工具
    └── config.plist
~~~

### 常见组件说明

| 组件 | 主要用途 |
|---|---|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

实际启用的驱动、Kext 和 ACPI 项目请以对应版本的 config.plist 为准。

## ⚙️ 双系统与进阶配置

原项目提供了通过 [Brigadier](https://github.com/corpnewt/brigadier) 获取 Boot Camp 支持文件的配置思路。双系统涉及 SMBIOS、Windows 驱动及启动项，操作前请备份配置。

如需修改 config.plist，请使用 ProperTree 或 OC Auxiliary Tools，并确认修改项与当前 EFI 版本相匹配。不要直接复制其他机型的配置片段。

---

## ❓ 常见问题

<details>
<summary><strong>触控板偶尔无响应怎么办？</strong></summary>

项目原说明提及 ELAN1200 触控板存在偶发无响应情况。可尝试重新启动或睡眠后唤醒，并在反馈问题时提供系统版本、EFI 版本和复现步骤。

</details>

<details>
<summary><strong>HDMI 外接显示器没有画面怎么办？</strong></summary>

项目硬件说明注明核显 HDMI 输出存在限制。请先确认显示器、线材和转接器正常，再核对当前 EFI 的显示配置。不要直接套用其他机型的 framebuffer 参数。

</details>

<details>
<summary><strong>启动黑屏或无法进入安装界面怎么办？</strong></summary>

请检查 EFI 是否与 macOS 版本匹配、BIOS 设置是否正确，以及 ACPI、EDID 是否适用于本机。反馈时尽量附上启动日志、错误截图和 EFI 版本。

</details>

<details>
<summary><strong>如何更改默认启动系统？</strong></summary>

可在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项，也可以在 macOS 的“系统设置 → 通用 → 启动磁盘”中选择启动系统。

</details>

<details>
<summary><strong>升级 macOS 前需要做什么？</strong></summary>

请先备份重要数据和 EFI，确认目标系统有对应 EFI，并查看最新 Release 与 Issues。不要在未经验证的情况下直接升级主力系统。

</details>

## ⚠️ 重要说明

1. **硬件匹配：** 本项目针对指定 VivoBook 机型，其他机型请勿直接套用。
2. **数据安全：** 安装、分区和升级前请备份重要数据。
3. **个人信息：** SMBIOS 序列号、MLB、UUID 等信息应使用自己的配置，不要公开分享。
4. **系统来源：** 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
5. **使用风险：** 黑苹果运行于非 Apple 官方硬件环境，可能存在功能缺失或系统更新后无法启动等问题。

## 🐛 反馈与贡献

遇到问题或有改进建议，欢迎通过 GitHub 反馈：

- [提交 Issue / Bug Report](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues)
- [查看 Pull Requests](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls)
- [查看全部 Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)

提交问题时建议附上：笔记本具体型号、硬件信息、macOS 版本、EFI / OpenCore 版本、问题复现步骤及错误截图或日志。

## 🙏 特别鸣谢

- [OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/) — 黑苹果安装指南
- [Acidanthera](https://github.com/acidanthera) — 核心驱动与工具开发
- [Dortania](https://dortania.github.io/) — 技术文档与社区资料
- [SSDTTime](https://github.com/corpnewt/SSDTTime) — ACPI 工具
- [MountEFI](https://github.com/corpnewt/MountEFI) — EFI 分区挂载工具
- [ProperTree](https://github.com/corpnewt/ProperTree) — 配置文件编辑工具
- [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) — OpenCore 配置工具
- [Brigadier](https://github.com/corpnewt/brigadier) — Boot Camp 支持文件工具

---

<div align="center">

**如果这个项目对你有帮助，欢迎点亮 ⭐ Star 支持作者！**

<a href="#-快速导航">⬆️ 返回顶部</a>

<br><sub>Maintained by <a href="https://github.com/bilijp153">bilijp153</a> · License: MIT</sub>

</div>
