<div align="center">

# ASUS VivoBook Hackintosh

**FL8700JP / X509JP · Intel Core i7-1065G7 · Ice Lake**

把 macOS 带到 VivoBook。

为 ASUS VivoBook 打造的 OpenCore EFI、硬件适配配置与安装指南。

[![EFI Release](https://img.shields.io/badge/EFI-v2.6.1-2563eb?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
[![OpenCore](https://img.shields.io/badge/OpenCore-1.0.5-6366f1?style=for-the-badge)](https://github.com/acidanthera/OpenCorePkg)
[![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-7c3aed?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)
[![License](https://img.shields.io/badge/License-MIT-475569?style=for-the-badge)](./License)

[立即下载 EFI](#-efi-下载)　·　[硬件兼容性](#-硬件兼容性)　·　[安装指南](#-安装指南)　·　[问题反馈](#-问题反馈)

[简体中文](./README.md) · [繁體中文](./README_繁體中文.md) · [English](./README_en.md)

</div>

---

<div align="center">
  <img src="./机型效果图/computer1.png" width="100%" alt="ASUS VivoBook running macOS">
  <sub>ASUS VivoBook · macOS on Intel Ice Lake</sub>
</div>

<br>

<table>
  <tr>
    <td align="center" width="25%">
      <sub>PROCESSOR</sub><br>
      <strong>Core i7</strong><br>
      <code>1065G7</code>
    </td>
    <td align="center" width="25%">
      <sub>GRAPHICS</sub><br>
      <strong>Iris Plus</strong><br>
      <code>G7</code>
    </td>
    <td align="center" width="25%">
      <sub>BOOTLOADER</sub><br>
      <strong>OpenCore</strong><br>
      <code>1.0.5</code>
    </td>
    <td align="center" width="25%">
      <sub>PROJECT BUILD</sub><br>
      <strong>Release</strong><br>
      <code>v2.6.1</code>
    </td>
  </tr>
</table>

## / 01 · 项目概览

这是一套面向 **ASUS VivoBook FL8700JP / X509JP** 的 Hackintosh 适配方案。仓库提供不同 macOS 版本对应的 EFI、设备兼容状态、安装流程和常见问题排查说明。

目标是让同机型用户能够快速完成三件事：**确认适配情况、下载正确 EFI、按步骤完成安装。**

### 设备配置

| 项目 | 型号 |
|:--|:--|
| 笔记本 | ASUS VivoBook FL8700JP / X509JP |
| CPU | Intel Core i7-1065G7 · Ice Lake |
| 核显 | Intel Iris Plus Graphics G7 |
| 独显 | NVIDIA GeForce MX330 |
| 音频 | Realtek ALC256 |
| Wi-Fi | Intel Wireless-AC 9461 |
| Bluetooth | Intel Bluetooth |
| 触控板 | ELAN1200 |
| 引导程序 | OpenCore |

<div align="center">
  <img src="./机型效果图/computer2.png" width="88%" alt="VivoBook system and hardware information">
  <sub>设备运行状态与系统信息</sub>
</div>

---

## / 02 · EFI 下载

<div align="center">

**选择与你计划安装的 macOS 版本对应的 EFI。**

每个压缩包均为独立配置，请勿交叉混用。

</div>

| macOS 版本 | EFI 压缩包 | 获取 |
|:--|:--|:--:|
| Catalina / Big Sur | `EFI-for-Catalina-BigSur.zip` | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) |
| Monterey | `EFI-for-Monterey.zip` | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) |
| Ventura / Sonoma | `EFI-for-Ventura-Sonoma.zip` | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | `EFI-for-Serquoia.zip` | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) |
| Tahoe 26 | `EFI-for-Tahoe.zip` | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) |

<div align="center">

[![All Releases](https://img.shields.io/badge/VIEW-ALL%20RELEASES-24292f?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)

</div>

### 最新版本 · v2.6.1

| 更新项 | 内容 |
|:--|:--|
| OpenCore | 更新至 1.0.5 |
| macOS | 增加 macOS 26（Tahoe）支持 |
| Fan Control | 修复风扇转速相关问题 |
| Boot UI | 更新 Tahoe 使用的 OpenCore 图标 |

---

## / 03 · 硬件兼容性

以下为设备功能状态概览。实际表现可能受到 macOS 版本、驱动版本和硬件批次影响。

| 组件 | 设备 | 状态 | 备注 |
|:--|:--|:--:|:--|
| CPU | Intel Core i7-1065G7 | 🟢 可用 | Ice Lake |
| 核显 | Intel Iris Plus G7 | 🟡 部分可用 | HDMI 输出存在限制 |
| 独显 | NVIDIA MX330 | 🔴 不支持 | 配置中屏蔽 |
| 音频 | Realtek ALC256 | 🟢 可用 | 以实际输入输出测试为准 |
| Wi-Fi | Intel Wireless-AC 9461 | 🟡 部分可用 | 隔空投送不可用 |
| Bluetooth | Intel Bluetooth | 🟢 可用 | 以实际连接情况为准 |
| 触控板 | ELAN1200 | 🟡 已知问题 | 偶发无响应 |
| USB-C | Type-C | 🟡 部分可用 | 不支持视频输出 |

### macOS 版本对应关系

| macOS | 对应 EFI |
|:--|:--|
| Catalina / Big Sur | Catalina / Big Sur |
| Monterey | Monterey |
| Ventura / Sonoma | Ventura / Sonoma |
| Sequoia | Sequoia |
| Tahoe 26 | Tahoe |

> EFI 可下载不代表所有硬件功能在所有系统版本中均达到相同表现。升级前请查看兼容状态，并做好备份。

---

## / 04 · 安装指南

### 安装前准备

| 工具 | 用途 | 地址 |
|:--|:--|:--|
| 对应版本 EFI | OpenCore 启动配置 | [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) |
| MountEFI | 挂载 EFI 分区 | [GitHub](https://github.com/corpnewt/MountEFI) |
| ProperTree | 编辑 config.plist | [GitHub](https://github.com/corpnewt/ProperTree) |
| OC Auxiliary Tools | OpenCore 配置管理 | [GitHub](https://github.com/ic005k/OCAuxiliaryTools) |
| SSDTTime | ACPI 提取与生成 | [GitHub](https://github.com/corpnewt/SSDTTime) |

### BIOS 建议设置

| 选项 | 建议值 |
|:--|:--|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（若 BIOS 提供该选项） |

修改 BIOS 前请记录原始设置。不同 BIOS 版本的菜单可能不同；没有对应选项时不要随意修改其他参数。

### 安装流程

```mermaid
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
```

<details>
<summary><strong>STEP 01 · 获取 EFI</strong></summary>

前往 [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)，根据目标 macOS 版本下载对应压缩包。保留一份原始文件，不要直接覆盖已有 EFI。

</details>

<details>
<summary><strong>STEP 02 · 备份设备</strong></summary>

备份重要数据、当前 EFI 和 BIOS 原始设置。建议将可用的旧 EFI 单独保存到 U 盘或其他存储设备，以便出现启动问题时恢复。

</details>

<details>
<summary><strong>STEP 03 · 检查 ACPI</strong></summary>

根据本机 ACPI 情况使用 [SSDTTime](https://github.com/corpnewt/SSDTTime) 提取和生成所需文件。替换 ACPI 文件前，确认文件用途和适配关系，并保留原始版本。

</details>

<details>
<summary><strong>STEP 04 · 检查屏幕 EDID</strong></summary>

读取本机屏幕 EDID，检查 config.plist 中显示设备对应的配置。不同屏幕面板可能存在差异，不要直接复制其他机器的 EDID 数据。

</details>

<details>
<summary><strong>STEP 05 · 制作 macOS 安装 U 盘</strong></summary>

准备 macOS 安装介质，将对应 EFI 放入 U 盘 EFI 分区。确认目录结构完整，且 config.plist 中启用的驱动与实际文件相匹配。

</details>

<details>
<summary><strong>STEP 06 · 启动并安装</strong></summary>

从 BIOS 启动菜单选择 U 盘，进入 OpenCore 启动界面后选择 macOS 安装项，按照安装程序提示完成系统安装。

</details>

<details>
<summary><strong>STEP 07 · 迁移 EFI</strong></summary>

系统安装完成并确认 U 盘 EFI 可以正常启动后，使用 [MountEFI](https://github.com/corpnewt/MountEFI) 挂载系统磁盘 EFI 分区，再复制 EFI 文件。替换前保留原有文件备份。

</details>

<details>
<summary><strong>STEP 08 · 配置 SMBIOS</strong></summary>

使用 ProperTree 或 OC Auxiliary Tools 检查 PlatformInfo。请自行生成并使用个人 SMBIOS 信息，不要复制他人的序列号、MLB、UUID 等数据，也不要公开分享自己的设备身份信息。

</details>

---

## / 05 · EFI 结构

```text
EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── ACPI/          # ACPI 补丁与 SSDT
    ├── Drivers/       # UEFI 驱动
    ├── Kexts/         # macOS 内核扩展
    ├── Tools/         # OpenCore 工具
    └── config.plist   # OpenCore 主配置
```

| 组件 | 用途 |
|:--|:--|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | 提供 Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

实际加载项目以对应 EFI 压缩包中的文件和 config.plist 为准。

---

## / 06 · 常见问题

<details>
<summary><strong>触控板偶尔无响应</strong></summary>

ELAN1200 在部分使用场景中可能出现偶发无响应。可尝试重新启动或睡眠后唤醒，并记录系统版本、EFI 版本和复现步骤。

</details>

<details>
<summary><strong>HDMI 外接显示器没有画面</strong></summary>

当前设备核显 HDMI 输出存在限制。请先确认显示器、线材和转接器工作正常，再检查显示配置。不要直接套用其他机型的 framebuffer 参数。

</details>

<details>
<summary><strong>启动黑屏或无法进入安装界面</strong></summary>

依次确认 EFI 是否对应当前 macOS 版本、BIOS 设置是否正确、ACPI 与 EDID 是否适配本机，以及 config.plist 是否被误修改。提交反馈时请附上错误截图或启动日志。

</details>

<details>
<summary><strong>如何修改默认启动系统？</strong></summary>

可在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项，也可以在 macOS「系统设置 → 通用 → 启动磁盘」中选择启动系统。

</details>

<details>
<summary><strong>升级 macOS 前需要做什么？</strong></summary>

先备份重要数据与 EFI，确认目标系统有对应 EFI，并查看最新 Release 和 Issues。未经验证，不建议直接升级主力系统。

</details>

---

## / 07 · Windows 双系统

如需配置 Windows / macOS 双系统，可使用 [Brigadier](https://github.com/corpnewt/brigadier) 获取 Boot Camp 支持文件，并根据实际情况配置 Windows 驱动和 OpenCore 启动项。

1. 使用 Brigadier 获取对应机型的 Boot Camp 支持文件。
2. 按照实际 Windows 安装环境准备驱动。
3. 检查 OpenCore 的 SMBIOS 与启动项设置。
4. 完成驱动安装后恢复临时修改的配置。
5. 分别测试 Windows 和 macOS 的启动情况。

双系统涉及启动项、SMBIOS 和 Windows 驱动，操作前请备份配置。不要直接套用其他机型的配置片段。

---

## / 08 · 使用须知

- 本 EFI 面向 ASUS VivoBook FL8700JP / X509JP，其他机型请勿直接使用。
- 安装、分区和系统升级前务必备份重要数据。
- SMBIOS 序列号、MLB、UUID 等信息应自行生成并妥善保管。
- 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
- Hackintosh 并非 Apple 官方支持方案，系统升级或硬件差异可能造成部分功能异常。

---

## / 09 · 问题反馈与致谢

| 渠道 | 适用场景 |
|:--|:--|
| [Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues) | 故障反馈、功能建议、使用交流 |
| [Pull Requests](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls) | 提交文档修订或配置改进 |
| [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) | 下载 EFI、查看版本更新 |

提交问题时，请尽量提供设备型号、硬件信息、macOS 版本、EFI 版本、复现步骤和错误截图 / 日志。

**特别鸣谢**

[Acidanthera](https://github.com/acidanthera) · [Dortania](https://dortania.github.io/OpenCore-Install-Guide/) · [SSDTTime](https://github.com/corpnewt/SSDTTime) · [MountEFI](https://github.com/corpnewt/MountEFI) · [ProperTree](https://github.com/corpnewt/ProperTree) · [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) · [Brigadier](https://github.com/corpnewt/brigadier)

---

<div align="center">

### MADE FOR VIVOBOOK · POWERED BY OPENCORE

**如果这份 EFI 对你有帮助，欢迎点亮 Star ⭐**

[![Star this project](https://img.shields.io/badge/STAR%20THIS%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh)

[返回顶部 ↑](#asus-vivobook-hackintosh)

<sub>Maintained by <a href="https://github.com/bilijp153">bilijp153</a> · MIT License</sub>

</div>
