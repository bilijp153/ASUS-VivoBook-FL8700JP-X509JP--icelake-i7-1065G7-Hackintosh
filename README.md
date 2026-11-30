<div align="center">

<img src="./机型效果图/hackintosh-cn.png" width="156" alt="Hackintosh">

# ASUS VivoBook Hackintosh

### FL8700JP / X509JP · Intel Ice Lake

**把 macOS 带到 VivoBook。**

专为 ASUS VivoBook FL8700JP / X509JP 打造的 OpenCore EFI、硬件适配方案与安装手册。

<br>

[![Download](https://img.shields.io/badge/GET%20EFI-v2.6.1-1677ff?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
[![OpenCore](https://img.shields.io/badge/OpenCore-1.0.5-5865f2?style=for-the-badge)](https://github.com/acidanthera/OpenCorePkg)
[![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-7c3aed?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)
[![License](https://img.shields.io/badge/License-MIT-334155?style=for-the-badge)](./License)

[简体中文](./README.md)　·　[繁體中文](./README_繁體中文.md)　·　[English](./README_en.md)

[下载 EFI](#efi-下载)　/　[设备规格](#设备规格)　/　[安装手册](#安装手册)　/　[常见问题](#常见问题)

</div>

---

<div align="center">

## BUILT FOR VIVOBOOK

**一台笔记本 · 一套专属配置 · 多个 macOS 世代**

</div>

<div align="center">
  <img src="./机型效果图/computer1.png" width="96%" alt="ASUS VivoBook macOS 桌面展示">
</div>

<br>

<table>
  <tr>
    <td align="center" width="25%">
      <strong>PROCESSOR</strong><br>
      <sub>Intel Core i7</sub><br>
      **1065G7**
    </td>
    <td align="center" width="25%">
      <strong>GRAPHICS</strong><br>
      <sub>Iris Plus</sub><br>
      **G7**
    </td>
    <td align="center" width="25%">
      <strong>BOOTLOADER</strong><br>
      <sub>OpenCore</sub><br>
      **1.0.5**
    </td>
    <td align="center" width="25%">
      <strong>RELEASE</strong><br>
      <sub>Latest build</sub><br>
      **v2.6.1**
    </td>
  </tr>
</table>

---

## 01 / 项目介绍

这是一套面向 **ASUS VivoBook FL8700JP / X509JP** 的 Hackintosh 适配方案。围绕 Intel Ice Lake 平台进行 EFI 配置与系统适配，整理了多个 macOS 版本的启动文件、硬件功能状态和从准备到安装的操作流程。

我们希望这份仓库不仅能提供 EFI 下载，也能让每一位同机型用户快速了解设备适配情况、选对系统版本，并在遇到问题时找到明确的排查方向。

### 设备规格

| 硬件项目 | 设备型号 |
|:--|:--|
| Notebook | ASUS VivoBook FL8700JP / X509JP |
| Processor | Intel Core i7-1065G7 · Ice Lake |
| iGPU | Intel Iris Plus Graphics G7 |
| dGPU | NVIDIA GeForce MX330 |
| Audio | Realtek ALC256 |
| Wi-Fi | Intel Wireless-AC 9461 |
| Bluetooth | Intel Bluetooth |
| Touchpad | ELAN1200 |
| Bootloader | OpenCore |

<div align="center">
  <img src="./机型效果图/computer2.png" width="92%" alt="macOS 系统信息与硬件识别">
  <br>
  <sub>设备运行状态与系统信息</sub>
</div>

---

## 02 / EFI 下载

<div align="center">

### CHOOSE YOUR macOS

按计划安装的 macOS 版本选择对应 EFI。每个压缩包均为独立配置，请勿交叉混用。

</div>

| macOS | EFI Package | 下载 |
|:--|:--|:--:|
| Catalina / Big Sur | EFI-for-Catalina-BigSur.zip | [DOWNLOAD](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) |
| Monterey | EFI-for-Monterey.zip | [DOWNLOAD](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) |
| Ventura / Sonoma | EFI-for-Ventura-Sonoma.zip | [DOWNLOAD](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | EFI-for-Serquoia.zip | [DOWNLOAD](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) |
| Tahoe 26 | EFI-for-Tahoe.zip | [DOWNLOAD](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) |

<div align="center">

[![All Releases](https://img.shields.io/badge/ALL%20VERSIONS-GitHub%20Releases-24292f?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)

</div>

### RELEASE NOTES · v2.6.1

| 项目 | 更新内容 |
|:--|:--|
| OpenCore | 更新至 1.0.5 |
| macOS | 增加 macOS 26（Tahoe）支持 |
| Fan Control | 修复风扇转速相关问题 |
| Boot UI | 更新 Tahoe 使用的 OpenCore 图标 |

---

## 03 / 硬件兼容性

我们将设备功能状态整理如下，方便安装前快速判断预期。实际体验会受到系统版本、驱动版本和硬件批次影响。

| 组件 | 型号 | 状态 | 说明 |
|:--|:--|:--:|:--|
| CPU | Intel Core i7-1065G7 | <img src="https://img.shields.io/badge/OK-22c55e?style=flat-square"> | Ice Lake |
| 核显 | Intel Iris Plus G7 | <img src="https://img.shields.io/badge/LIMITED-f59e0b?style=flat-square"> | HDMI 输出存在限制 |
| 独显 | NVIDIA MX330 | <img src="https://img.shields.io/badge/UNSUPPORTED-ef4444?style=flat-square"> | 配置中屏蔽 |
| Audio | Realtek ALC256 | <img src="https://img.shields.io/badge/OK-22c55e?style=flat-square"> | 以实际输入输出测试为准 |
| Wi-Fi | Intel Wireless-AC 9461 | <img src="https://img.shields.io/badge/PARTIAL-f59e0b?style=flat-square"> | 隔空投送不可用 |
| Bluetooth | Intel Bluetooth | <img src="https://img.shields.io/badge/OK-22c55e?style=flat-square"> | 以实际连接情况为准 |
| Touchpad | ELAN1200 | <img src="https://img.shields.io/badge/KNOWN%20ISSUE-f59e0b?style=flat-square"> | 偶发无响应 |
| USB-C | Type-C | <img src="https://img.shields.io/badge/PARTIAL-f59e0b?style=flat-square"> | 不支持视频输出 |

### macOS 版本矩阵

| macOS | EFI 下载包 |
|:--|:--|
| Catalina | Catalina / Big Sur |
| Big Sur | Catalina / Big Sur |
| Monterey | Monterey |
| Ventura | Ventura / Sonoma |
| Sonoma | Ventura / Sonoma |
| Sequoia | Sequoia |
| Tahoe 26 | Tahoe |

> EFI 可下载不代表每一项硬件功能在所有系统版本中都达到相同表现。请结合上方兼容状态和实际使用情况判断。

---

## 04 / 安装手册

### 安装前准备

| 工具 / 文件 | 用途 | 项目地址 |
|:--|:--|:--|
| 对应版本 EFI | OpenCore 启动配置 | [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) |
| MountEFI | 挂载 EFI 分区 | [GitHub](https://github.com/corpnewt/MountEFI) |
| ProperTree | 编辑 config.plist | [GitHub](https://github.com/corpnewt/ProperTree) |
| OC Auxiliary Tools | OpenCore 配置管理 | [GitHub](https://github.com/ic005k/OCAuxiliaryTools) |
| SSDTTime | ACPI 提取与生成 | [GitHub](https://github.com/corpnewt/SSDTTime) |

### BIOS 设置

| 选项 | 建议值 |
|:--|:--|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（若 BIOS 提供该选项） |

修改 BIOS 前先记录原始设置。不同 BIOS 版本菜单可能不同；没有对应选项时不要随意修改其他参数。

### 安装流程

~~~mermaid
flowchart TD
    A[确认设备型号] --> B[选择 macOS 版本]
    B --> C[下载对应 EFI]
    C --> D[备份数据与原 EFI]
    D --> E[检查 ACPI / EDID]
    E --> F[制作安装 U 盘]
    F --> G[OpenCore 启动]
    G --> H[安装 macOS]
    H --> I[迁移 EFI 至系统磁盘]
    I --> J[检查设备功能]
~~~

### STEP 01 · 获取 EFI

前往 [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)，根据目标 macOS 版本下载对应压缩包。下载后先保留一份原始文件，不要直接覆盖已有 EFI。

### STEP 02 · 备份设备

备份重要数据、当前 EFI 和 BIOS 原始设置。建议将可用的旧 EFI 单独保存到 U 盘或其他存储设备，确保出现启动问题时能够恢复。

### STEP 03 · 检查 ACPI

根据本机 ACPI 情况使用 [SSDTTime](https://github.com/corpnewt/SSDTTime) 提取和生成所需文件。替换 ACPI 文件前，先确认文件用途和适配关系，并保留原始版本。

### STEP 04 · 检查屏幕 EDID

读取本机屏幕 EDID，检查 config.plist 中显示设备对应的配置。不同屏幕面板可能存在差异，不要直接复制其他机器的 EDID 数据。

### STEP 05 · 制作 macOS 安装 U 盘

准备 macOS 安装介质，将对应 EFI 放入 U 盘 EFI 分区。确认目录结构完整，且 config.plist 中启用的驱动与实际文件相匹配。

### STEP 06 · 启动并安装

从 BIOS 启动菜单选择 U 盘，进入 OpenCore 启动界面后选择 macOS 安装项。按照安装程序提示完成系统安装。

### STEP 07 · 安装后迁移 EFI

系统安装完成并确认 U 盘 EFI 可以正常启动后，使用 [MountEFI](https://github.com/corpnewt/MountEFI) 挂载系统磁盘 EFI 分区，再复制 EFI 文件。替换前保留原有文件备份。

### STEP 08 · 配置 SMBIOS

使用 ProperTree 或 OC Auxiliary Tools 检查 PlatformInfo。请自行生成并使用个人 SMBIOS 信息，不要复制他人的序列号、MLB、UUID 等数据，也不要公开分享自己的设备身份信息。

---

## 05 / EFI 结构与核心组件

~~~text
EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── ACPI/          # ACPI 补丁与 SSDT
    ├── Drivers/       # UEFI 驱动
    ├── Kexts/         # macOS 内核扩展
    ├── Tools/         # OpenCore 工具
    └── config.plist   # OpenCore 主配置
~~~

| 组件 | 功能 |
|:--|:--|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | 提供 Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

以上为常见组件用途。实际加载项目以对应 EFI 压缩包中的文件和 config.plist 为准。

---

## 06 / 常见问题

<details>
<summary><strong>触控板偶尔无响应</strong></summary>

ELAN1200 在部分使用场景中可能出现偶发无响应。可尝试重新启动或睡眠后唤醒，并记录系统版本、EFI 版本和复现步骤，方便进一步定位。

</details>

<details>
<summary><strong>HDMI 外接显示器没有画面</strong></summary>

当前设备核显 HDMI 输出存在限制。请先确认显示器、线材和转接器工作正常，再检查显示配置。不要直接套用其他机型的 framebuffer 参数。

</details>

<details>
<summary><strong>启动黑屏或无法进入安装界面</strong></summary>

建议依次确认 EFI 是否对应当前 macOS 版本、BIOS 设置是否正确、ACPI 与 EDID 是否适配本机，以及 config.plist 是否被误修改。提交反馈时请附上错误截图或启动日志。

</details>

<details>
<summary><strong>如何修改默认启动系统</strong></summary>

可在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项，也可以在 macOS“系统设置 → 通用 → 启动磁盘”中选择启动系统。

</details>

<details>
<summary><strong>升级 macOS 前需要做什么</strong></summary>

先备份重要数据与 EFI，确认目标系统有对应 EFI，并查看最新 Release 和 Issues。未经验证，不建议直接升级主力系统。

</details>

---

## 07 / 双系统与扩展配置

如需配置 Windows / macOS 双系统，可使用 [Brigadier](https://github.com/corpnewt/brigadier) 获取 Boot Camp 支持文件，并根据实际情况配置 Windows 驱动和 OpenCore 启动项。

1. 使用 Brigadier 获取对应机型的 Boot Camp 支持文件。
2. 按照实际 Windows 安装环境准备驱动。
3. 检查 OpenCore 的 SMBIOS 与启动项设置。
4. 完成驱动安装后恢复临时修改的配置。
5. 分别测试 Windows 和 macOS 的启动情况。

双系统涉及启动项、SMBIOS 和 Windows 驱动，操作前请备份配置。不要直接套用其他机型的配置片段。

---

## 08 / 安全与使用须知

- 本 EFI 面向 ASUS VivoBook FL8700JP / X509JP，其他机型请勿直接使用。
- 安装、分区和系统升级前务必备份重要数据。
- SMBIOS 序列号、MLB、UUID 等信息应自行生成并妥善保管。
- 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
- Hackintosh 并非 Apple 官方支持方案，系统升级或硬件差异可能造成部分功能异常。

---

## 09 / 反馈与社区

发现问题、希望分享新的测试结果，或想帮助改进文档，欢迎通过 GitHub 联系项目维护者。

| 渠道 | 适用场景 |
|:--|:--|
| [Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues) | 故障反馈、功能建议、使用交流 |
| [Pull Requests](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls) | 提交文档修订或配置改进 |
| [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) | 下载 EFI、查看版本更新 |

提交问题时，请尽量提供设备型号、硬件信息、macOS 版本、EFI 版本、复现步骤和错误截图 / 日志。

### 特别鸣谢

- [Acidanthera](https://github.com/acidanthera) · OpenCore 与核心驱动
- [Dortania](https://dortania.github.io/OpenCore-Install-Guide/) · OpenCore 安装指南
- [SSDTTime](https://github.com/corpnewt/SSDTTime) · ACPI 工具
- [MountEFI](https://github.com/corpnewt/MountEFI) · EFI 分区挂载工具
- [ProperTree](https://github.com/corpnewt/ProperTree) · 配置文件编辑工具
- [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) · OpenCore 配置管理
- [Brigadier](https://github.com/corpnewt/brigadier) · Boot Camp 支持文件工具

---

<div align="center">

### MADE FOR VIVOBOOK. POWERED BY OPENCORE.

**如果这份 EFI 对你有帮助，欢迎点亮 Star ⭐**

[![Star](https://img.shields.io/badge/STAR%20THIS%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh)

[返回顶部](#asus-vivobook-hackintosh)

<sub>Maintained by <a href="https://github.com/bilijp153">bilijp153</a> · MIT License</sub>

</div>
