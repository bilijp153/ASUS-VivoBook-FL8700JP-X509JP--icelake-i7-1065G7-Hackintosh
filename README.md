<div align="center">

<img src="./机型效果图/hackintosh-cn.png" width="170" alt="Hackintosh Logo">

# ASUS VivoBook · Hackintosh

### FL8700JP / X509JP · Intel Ice Lake · OpenCore

**让经典 VivoBook，拥有 macOS 的体验。**

为 ASUS VivoBook FL8700JP / X509JP 打造的黑苹果 EFI、安装指南与硬件适配记录。

[![Latest Release](https://img.shields.io/badge/Download-v2.6.1-2563eb?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
![OpenCore](https://img.shields.io/badge/OpenCore-1.0.5-475569?style=for-the-badge&logo=apple&logoColor=white)
![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-475569?style=for-the-badge&logo=apple&logoColor=white)
[![License](https://img.shields.io/badge/License-MIT-475569?style=for-the-badge)](./License)

[简体中文](./README.md) · [繁體中文](./README_繁體中文.md) · [English](./README_en.md)

[项目介绍](#项目介绍) · [EFI 下载](#efi-下载) · [硬件状态](#硬件兼容性) · [安装指南](#安装指南) · [常见问题](#常见问题)

</div>

---

## 项目介绍

本仓库专注于 **ASUS VivoBook FL8700JP / X509JP** 的 macOS 安装与适配，提供按系统版本区分的 OpenCore EFI，以及硬件信息、安装步骤和问题排查参考。

<div align="center">
  <img src="./机型效果图/computer1.png" width="94%" alt="macOS 桌面运行效果">
  <br>
  <sub>macOS 桌面运行效果 · 项目设备实机展示</sub>
</div>

### 设备概览

| 项目 | 设备信息 | 项目 | 设备信息 |
|:--|:--|:--|:--|
| 笔记本型号 | ASUS VivoBook FL8700JP / X509JP | 平台 | Intel Ice Lake |
| 处理器 | Intel Core i7-1065G7 | 核显 | Intel Iris Plus Graphics G7 |
| 独立显卡 | NVIDIA GeForce MX330 | 声卡 | Realtek ALC256 |
| 无线网卡 | Intel Wireless-AC 9461 | 触控板 | ELAN1200 |
| 引导程序 | OpenCore | 最新发布 | v2.6.1 |

> **适配提醒**：本项目是针对特定机型整理的 EFI，不是通用笔记本 EFI。同系列机器也可能因屏幕、无线网卡、BIOS 或其他硬件差异而需要单独调整。

### 系统信息展示

<div align="center">
  <img src="./机型效果图/computer2.png" width="94%" alt="macOS 系统与硬件信息">
  <br>
  <sub>系统信息与硬件识别展示</sub>
</div>

---

## EFI 下载

<div align="center">

### 找到你的 macOS 版本，下载对应 EFI

**当前 Release：v2.6.1** · **OpenCore：1.0.5**

</div>

| macOS 版本 | 下载文件 | 下载入口 |
|:--|:--|:--:|
| Catalina / Big Sur | EFI-for-Catalina-BigSur.zip | [⬇ 下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) |
| Monterey | EFI-for-Monterey.zip | [⬇ 下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) |
| Ventura / Sonoma | EFI-for-Ventura-Sonoma.zip | [⬇ 下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | EFI-for-Serquoia.zip | [⬇ 下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) |
| Tahoe 26 | EFI-for-Tahoe.zip | [⬇ 下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) |

<div align="center">

[![View all releases](https://img.shields.io/badge/VIEW%20ALL%20RELEASES-GitHub-24292f?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)

</div>

### v2.6.1 更新内容

| 模块 | 更新说明 |
|:--|:--|
| OpenCore | 更新至 1.0.5 |
| macOS | 增加 macOS 26（Tahoe）支持 |
| 风扇 | 修复风扇转速相关问题 |
| 启动界面 | 更新 Tahoe 使用的 OpenCore 图标 |

> 下载前请核对压缩包名称与目标 macOS 版本。不同系统版本的 EFI 不建议混用。Release 中提供 EFI 不代表所有硬件功能在所有系统版本下均已验证。

---

## 硬件兼容性

以下状态根据仓库原有说明整理，实际结果可能因 macOS 版本、驱动版本和硬件批次而不同。

| 硬件 | 型号 / 规格 | 状态 | 备注 |
|:--|:--|:--:|:--|
| CPU | Intel Core i7-1065G7 | ✅ 支持 | Ice Lake 平台 |
| 核显 | Intel Iris Plus Graphics G7 | ⚠️ 有限制 | 原说明注明 HDMI 输出不可用 |
| 独立显卡 | NVIDIA GeForce MX330 | ❌ 不支持 | 配置中屏蔽 |
| 声卡 | Realtek ALC256 | ✅ 支持 | 请以实际音频输入、输出测试为准 |
| 无线网卡 | Intel Wireless-AC 9461 | ⚠️ 部分支持 | 原说明注明隔空投送不可用 |
| 蓝牙 | Intel Bluetooth | ✅ 支持 | 请以实际设备连接情况为准 |
| 触控板 | ELAN1200 | ⚠️ 已知问题 | 原说明提及偶发无响应 |
| USB Type-C | — | ⚠️ 部分支持 | 原说明注明不支持视频输出 |

### macOS 版本对应

| macOS | 项目提供的 EFI |
|:--|:--:|
| Catalina | ✓ |
| Big Sur | ✓ |
| Monterey | ✓ |
| Ventura | ✓ |
| Sonoma | ✓ |
| Sequoia | ✓ |
| Tahoe 26 | ✓ |

---

## 安装指南

### 01 · 安装前准备

请在开始前准备以下内容：

| 准备项目 | 说明 / 推荐工具 |
|:--|:--|
| EFI 文件 | 从上方下载与目标 macOS 版本对应的 EFI |
| 安装介质 | macOS 安装 U 盘 |
| EFI 挂载工具 | [MountEFI](https://github.com/corpnewt/MountEFI) |
| 配置编辑工具 | [ProperTree](https://github.com/corpnewt/ProperTree) / [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) |
| ACPI 工具 | [SSDTTime](https://github.com/corpnewt/SSDTTime) |
| 数据备份 | 备份重要数据、原 EFI 与配置文件 |

### 02 · BIOS 设置参考

项目原说明建议检查以下 BIOS 选项。不同 BIOS 版本的菜单名称可能不同，若没有对应选项，请勿随意修改其他参数。

| BIOS 选项 | 项目建议 |
|:--|:--|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（若 BIOS 提供该选项） |

**请先记录原始 BIOS 设置。** 修改前确认自己了解选项含义。

### 03 · 安装流程

~~~mermaid
flowchart TD
    A[确认设备型号与硬件] --> B[下载对应版本 EFI]
    B --> C[备份 EFI 与重要数据]
    C --> D[核对 ACPI / EDID]
    D --> E[制作 macOS 安装 U 盘]
    E --> F[从 U 盘启动 OpenCore]
    F --> G[安装 macOS]
    G --> H[迁移 EFI 至系统磁盘]
    H --> I[检查启动与硬件功能]
~~~

### 04 · 详细操作步骤

**步骤一：下载 EFI**

进入 [GitHub Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)，根据准备安装的 macOS 版本下载对应压缩包。

**步骤二：备份并解压**

保留下载的原始压缩包，并备份电脑当前 EFI。不要直接覆盖唯一可用的启动文件。

**步骤三：检查 ACPI**

项目原教程建议使用 [SSDTTime](https://github.com/corpnewt/SSDTTime) 提取本机 ACPI，并按实际情况生成或替换所需文件。替换前请保留原始文件，以便出现问题时恢复。

**步骤四：检查屏幕 EDID**

项目原教程包含 EDID 个性化配置。请先读取本机屏幕 EDID，再核对 config.plist 中对应显示路径的配置。不同屏幕面板的数据不可直接混用。

**步骤五：制作安装 U 盘**

使用可靠的 macOS 安装介质制作方式创建 U 盘，并将准备好的 EFI 放入 U 盘的 EFI 分区。

**步骤六：启动安装程序**

进入 BIOS 启动菜单，选择 U 盘启动；在 OpenCore 启动菜单中选择 macOS 安装项，按照安装程序提示完成安装。

**步骤七：迁移 EFI**

确认系统安装完成且 EFI 可以正常启动后，使用 [MountEFI](https://github.com/corpnewt/MountEFI) 挂载系统磁盘的 EFI 分区，再将 EFI 文件复制过去。

**步骤八：配置 SMBIOS**

使用 ProperTree 或 OC Auxiliary Tools 检查 PlatformInfo。序列号、MLB、UUID 等信息应由使用者自行生成，切勿复制他人的身份信息。

> ⚠️ ACPI、EDID 和 SMBIOS 都需要结合本机情况核对。错误配置可能导致黑屏、无法启动或硬件功能异常。

---

## EFI 目录结构

以下为 OpenCore EFI 的常见结构示意。不同系统版本和 Release 中的实际文件可能有所区别，请以下载包内容为准。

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

### 常见组件说明

| 组件 | 主要用途 |
|:--|:--|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | 提供 Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

实际启用的驱动、Kext 和 ACPI 项目请以对应版本的 config.plist 为准。

---

## 双系统与进阶配置

项目原说明包含通过 [Brigadier](https://github.com/corpnewt/brigadier) 获取 Boot Camp 支持文件的配置思路。

基本流程参考：

1. 使用 Brigadier 获取对应机型的 Boot Camp 支持文件。
2. 按项目原教程准备 Windows 侧驱动文件。
3. 根据实际需求检查 OpenCore 的 SMBIOS 相关配置。
4. 完成驱动安装后，恢复此前修改过的配置。
5. 重启并确认 macOS 与 Windows 均可正常启动。

双系统涉及 SMBIOS、Windows 驱动及启动项，修改前请备份配置。不要在不了解配置作用时直接复制其他机型的配置片段。

---

## 常见问题

<details>
<summary><strong>Q1 · 触控板偶尔无响应怎么办？</strong></summary>

项目原有说明提及 ELAN1200 触控板存在偶发无响应情况。可尝试重新启动或睡眠后唤醒，并记录 macOS 版本、EFI 版本和复现步骤，以便进一步排查。

</details>

<details>
<summary><strong>Q2 · HDMI 外接显示器没有画面怎么办？</strong></summary>

项目硬件说明注明核显 HDMI 输出存在限制。请先确认显示器、线材和转接器正常，再核对当前 EFI 的显示配置。不要直接套用其他机型的 framebuffer 参数。

</details>

<details>
<summary><strong>Q3 · 启动黑屏或无法进入安装界面怎么办？</strong></summary>

建议依次检查：

1. EFI 是否与目标 macOS 版本匹配。
2. BIOS 设置是否符合项目要求。
3. ACPI、EDID 配置是否适用于本机。
4. 最近是否修改过 config.plist 或替换过驱动。

提交反馈时请附上错误截图或启动日志。

</details>

<details>
<summary><strong>Q4 · 如何更改默认启动系统？</strong></summary>

可在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项，也可以在 macOS 的“系统设置 → 通用 → 启动磁盘”中选择启动系统。

</details>

<details>
<summary><strong>Q5 · 升级 macOS 前需要注意什么？</strong></summary>

升级前请备份 EFI 和重要数据，确认项目有对应系统版本的 EFI，并查看最新 Release 与 Issues。未经验证，不建议直接升级主力系统。

</details>

---

## 重要说明

- **机型限制：** 本项目针对 FL8700JP / X509JP，其他机型请勿直接套用。
- **数据安全：** 安装、分区和升级前，请备份重要数据。
- **SMBIOS 隐私：** 不要公开分享个人序列号、MLB、UUID 等信息。
- **系统来源：** 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
- **使用风险：** Hackintosh 并非 Apple 官方支持方案，系统升级或硬件差异可能导致功能异常。

## 问题反馈与贡献

如果你遇到问题、发现文档错误，或有新的测试结果，欢迎通过 GitHub 反馈：

| 渠道 | 用途 |
|:--|:--|
| [Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues) | 报告问题、提交建议、分享经验 |
| [Pull Requests](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls) | 提交文档或配置改进 |
| [Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) | 下载 EFI、查看版本更新 |

提交问题时，请尽量提供笔记本具体型号、硬件信息、macOS 版本、EFI 版本、复现步骤和错误截图 / 日志。

## 特别鸣谢

感谢以下项目与开发者提供的工具、驱动和技术资料：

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

### 如果这个项目对你有帮助，欢迎点亮 ⭐ Star 支持作者！

[返回项目主页](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh) · [查看全部 Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)

<sub>Maintained by <a href="https://github.com/bilijp153">bilijp153</a> · MIT License</sub>

</div>
