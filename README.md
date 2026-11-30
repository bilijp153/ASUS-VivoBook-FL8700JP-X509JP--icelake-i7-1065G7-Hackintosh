<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./机型效果图/hackintosh-cndark.png">
    <img src="./机型效果图/hackintosh-cn.png" width="180" alt="ASUS VivoBook Hackintosh">
  </picture>

  <h1>ASUS VivoBook · Hackintosh</h1>
  <h3>FL8700JP / X509JP · Intel Ice Lake Platform</h3>
  <p><strong>让这台 VivoBook，拥有 macOS 的体验。</strong></p>
  <p>为 ASUS VivoBook FL8700JP / X509JP 定制的 OpenCore EFI 与安装参考</p>

  <p>
    <a href="./README.md">简体中文</a>　·　
    <a href="./README_繁體中文.md">繁體中文</a>　·　
    <a href="./README_en.md">English</a>
  </p>

  <p>
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases"><img src="https://img.shields.io/badge/下载最新EFI-v2.6.1-2563eb?style=for-the-badge&logo=github&logoColor=white" alt="Download EFI"></a>
    <img src="https://img.shields.io/badge/OpenCore-1.0.5-64748b?style=for-the-badge&logo=apple&logoColor=white" alt="OpenCore">
    <img src="https://img.shields.io/badge/macOS-Tahoe%2026-64748b?style=for-the-badge&logo=apple&logoColor=white" alt="macOS Tahoe">
    <img src="https://img.shields.io/badge/License-MIT-64748b?style=for-the-badge" alt="MIT License">
  </p>
  <p>
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/stargazers">⭐ Star</a>　·　
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues">🐛 Issues</a>　·　
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases">📦 Releases</a>
  </p>
</div>

---

<div align="center">
  <h2>PROJECT OVERVIEW</h2>
  <p>一份为特定机型持续整理的 Hackintosh 配置、EFI 文件与安装记录</p>
</div>

<table>
  <tr>
    <td align="center" width="25%"><strong>DEVICE</strong><br>ASUS VivoBook<br>FL8700JP / X509JP</td>
    <td align="center" width="25%"><strong>PROCESSOR</strong><br>Intel Core<br>i7-1065G7</td>
    <td align="center" width="25%"><strong>GRAPHICS</strong><br>Intel Iris Plus<br>G7</td>
    <td align="center" width="25%"><strong>BOOTLOADER</strong><br>OpenCore<br>1.0.5</td>
  </tr>
</table>

## 目录

<table>
  <tr>
    <td width="50%">
      <strong>01 · 项目介绍</strong><br>
      <a href="#项目介绍">项目目标 / 设备信息 / 展示</a><br><br>
      <strong>02 · EFI 下载</strong><br>
      <a href="#efi-下载">各 macOS 版本对应下载包</a><br><br>
      <strong>03 · 硬件状态</strong><br>
      <a href="#硬件兼容与功能状态">硬件兼容 / 已知限制</a>
    </td>
    <td width="50%">
      <strong>04 · 安装说明</strong><br>
      <a href="#安装指南">准备工作 / 安装流程</a><br><br>
      <strong>05 · 配置参考</strong><br>
      <a href="#efi-目录结构">EFI 结构 / 常用组件</a><br><br>
      <strong>06 · 支持与反馈</strong><br>
      <a href="#常见问题">FAQ / Issues / 致谢</a>
    </td>
  </tr>
</table>

---

## 项目介绍

本项目用于记录和分享 ASUS VivoBook FL8700JP / X509JP 在 Intel Ice Lake 平台上运行 macOS 的相关配置。仓库包含 EFI 文件、版本下载以及安装和调试参考，方便同机型用户查找资料。

<table>
  <tr>
    <td width="50%">
      <strong>项目定位</strong><br>
      面向 FL8700JP / X509JP 的定制 EFI，不是适用于所有华硕笔记本的通用 EFI。
    </td>
    <td width="50%">
      <strong>使用建议</strong><br>
      下载前确认 CPU、核显、无线网卡、屏幕面板等硬件与项目目标设备接近。
    </td>
  </tr>
</table>

### 设备基本信息

| 项目 | 规格 |
|:--|:--|
| 笔记本 | ASUS VivoBook FL8700JP / X509JP |
| CPU | Intel Core i7-1065G7（Ice Lake） |
| 核显 | Intel Iris Plus Graphics G7 |
| 独显 | NVIDIA GeForce MX330 |
| 音频 | Realtek ALC256 |
| 无线网卡 | Intel Wireless-AC 9461 |
| 触控板 | ELAN1200 |
| 引导程序 | OpenCore |
| 最新发布 | v2.6.1 |

### 系统效果展示

<div align="center">
  <img src="https://raw.githubusercontent.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/main/机型效果图/computer1.png" width="92%" alt="macOS 桌面运行效果">
  <p><sub>macOS 桌面运行效果</sub></p>
  <img src="https://raw.githubusercontent.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/main/机型效果图/computer2.png" width="92%" alt="系统硬件信息">
  <p><sub>系统与硬件信息展示</sub></p>
</div>

---

## EFI 下载

<div align="center">
  <h3>选择你的 macOS 版本</h3>
  <p>以下文件来自项目 v2.6.1 Release。请按目标系统选择，不要将不同系统版本的 EFI 混用。</p>
</div>

| macOS 版本 | EFI 文件 | 下载 |
|:--|:--|:--:|
| Catalina / Big Sur | EFI-for-Catalina-BigSur.zip | [下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) |
| Monterey | EFI-for-Monterey.zip | [下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) |
| Ventura / Sonoma | EFI-for-Ventura-Sonoma.zip | [下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | EFI-for-Serquoia.zip | [下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) |
| Tahoe 26 | EFI-for-Tahoe.zip | [下载](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) |

<p align="center">
  <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases">
    <img src="https://img.shields.io/badge/查看全部版本-GitHub%20Releases-2563eb?style=for-the-badge&logo=github" alt="All Releases">
  </a>
</p>

### v2.6.1 更新记录

| 更新项目 | 说明 |
|:--|:--|
| OpenCore | 更新至 1.0.5 |
| macOS | 增加 macOS 26（Tahoe）支持 |
| 风扇 | 修复风扇转速相关问题 |
| 启动界面 | 更新 Tahoe 使用的 OpenCore 图标 |

> 版本信息以仓库 Release 页面为准。下载前请查看压缩包名称和发布说明。

---

## 硬件兼容与功能状态

以下内容依据仓库原有说明整理。不同硬件批次、BIOS 版本、macOS 版本和驱动组合可能造成实际表现差异。

| 硬件 | 型号 | 状态 | 备注 |
|:--|:--|:--:|:--|
| 处理器 | Intel Core i7-1065G7 | <img src="https://img.shields.io/badge/支持-2ea44f?style=flat-square"> | Ice Lake 平台 |
| 核显 | Intel Iris Plus G7 | <img src="https://img.shields.io/badge/有限支持-d69e2e?style=flat-square"> | 原说明注明 HDMI 输出不可用 |
| 独立显卡 | NVIDIA MX330 | <img src="https://img.shields.io/badge/不支持-c0392b?style=flat-square"> | 配置中屏蔽 |
| 声卡 | Realtek ALC256 | <img src="https://img.shields.io/badge/支持-2ea44f?style=flat-square"> | 以实际音频输入输出为准 |
| 无线网卡 | Intel Wireless-AC 9461 | <img src="https://img.shields.io/badge/部分支持-d69e2e?style=flat-square"> | 原说明注明隔空投送不可用 |
| 蓝牙 | Intel Bluetooth | <img src="https://img.shields.io/badge/支持-2ea44f?style=flat-square"> | 以实际连接情况为准 |
| 触控板 | ELAN1200 | <img src="https://img.shields.io/badge/已知问题-d69e2e?style=flat-square"> | 偶发无响应 |
| USB Type-C | — | <img src="https://img.shields.io/badge/部分支持-d69e2e?style=flat-square"> | 原说明注明不支持视频输出 |

### macOS 版本对应关系

| 系统 | 项目提供 EFI | 对应下载包 |
|:--|:--:|:--|
| Catalina | ✓ | Catalina / Big Sur |
| Big Sur | ✓ | Catalina / Big Sur |
| Monterey | ✓ | Monterey |
| Ventura | ✓ | Ventura / Sonoma |
| Sonoma | ✓ | Ventura / Sonoma |
| Sequoia | ✓ | Sequoia |
| Tahoe 26 | ✓ | Tahoe |

---

## 安装指南

### 安装前准备

| 准备项目 | 说明 / 工具 |
|:--|:--|
| EFI 文件 | 从上方下载与目标 macOS 对应的 EFI |
| 安装介质 | 准备 macOS 安装 U 盘 |
| EFI 挂载 | [MountEFI](https://github.com/corpnewt/MountEFI) |
| 配置编辑 | [ProperTree](https://github.com/corpnewt/ProperTree) / [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) |
| ACPI 工具 | [SSDTTime](https://github.com/corpnewt/SSDTTime) |
| 数据备份 | 备份系统数据、原 EFI 和重要配置 |

### BIOS 设置参考

项目原说明建议检查以下选项。不同 BIOS 版本的菜单名称和可选项目可能不同。

| BIOS 项目 | 建议设置 |
|:--|:--|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（若 BIOS 提供该选项） |

**请先记录 BIOS 原始设置。** 如果找不到对应选项，不要随意修改其他参数。

### 安装流程一览

~~~mermaid
flowchart TD
    A[确认笔记本硬件型号] --> B[下载对应版本 EFI]
    B --> C[备份 EFI 与重要数据]
    C --> D[检查 ACPI / EDID 配置]
    D --> E[制作 macOS 安装 U 盘]
    E --> F[从 U 盘启动 OpenCore]
    F --> G[安装 macOS]
    G --> H[迁移 EFI 至系统磁盘]
    H --> I[检查启动与硬件功能]
~~~

### 详细操作步骤

**01 · 下载 EFI**

进入 [GitHub Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)，按 macOS 版本下载对应压缩包。

**02 · 备份与解压**

保留原始压缩包，备份电脑当前 EFI。不要直接覆盖唯一可用的启动文件。

**03 · 检查 ACPI**

项目原安装说明提及使用 SSDTTime 提取本机 ACPI。生成和替换文件前，请确认其适用于本机，并保留原始文件以便回退。

**04 · 检查显示配置**

项目原教程还包含 EDID 个性化配置。请读取本机屏幕 EDID，再核对 config.plist 中对应显示路径的配置；不要照搬其他面板的数据。

**05 · 制作安装 U 盘**

使用可靠的 macOS 安装介质制作方式创建 U 盘，并将准备好的 EFI 放入 U 盘 EFI 分区。

**06 · 启动安装**

进入 BIOS 启动菜单，选择 U 盘启动；在 OpenCore 菜单中选择 macOS 安装项，按安装程序提示完成安装。

**07 · 迁移 EFI**

系统安装完成并确认 EFI 可以正常启动后，再使用 MountEFI 挂载系统磁盘的 EFI 分区，将 EFI 文件复制过去。

**08 · 检查 SMBIOS**

使用 ProperTree 或 OC Auxiliary Tools 检查 PlatformInfo。序列号、MLB、UUID 等信息应由使用者自行生成，切勿复制他人的身份信息。

> ⚠️ ACPI、EDID、SMBIOS 等配置需要结合实际设备核对。错误配置可能导致黑屏、无法启动或功能异常。

---

## EFI 目录结构

以下为 OpenCore EFI 的结构示意。不同系统版本、不同 Release 中的文件可能有所区别，请以实际下载包为准。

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

### 常见驱动组件

| 组件 | 作用 |
|:--|:--|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | 提供 Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

---

## 常见问题

<details>
<summary><strong>Q1 · 触控板偶尔无响应怎么办？</strong></summary>
<p>项目原有说明提及 ELAN1200 触控板存在偶发无响应情况。可尝试重启或睡眠后唤醒，并记录 macOS 版本、EFI 版本和复现步骤，以便排查。</p>
</details>

<details>
<summary><strong>Q2 · HDMI 外接显示器没有画面怎么办？</strong></summary>
<p>项目硬件说明注明核显 HDMI 输出存在限制。请先确认显示器、线材和转接器正常，再核对当前 EFI 的显示配置。不要直接套用其他机型的 framebuffer 参数。</p>
</details>

<details>
<summary><strong>Q3 · 启动黑屏或无法进入安装界面怎么办？</strong></summary>
<ol>
  <li>确认 EFI 与目标 macOS 版本对应。</li>
  <li>检查 BIOS 设置是否符合项目要求。</li>
  <li>确认 ACPI、EDID 配置适用于本机。</li>
  <li>恢复最近修改前的 config.plist，排除配置错误。</li>
  <li>提交问题时附上错误截图或启动日志。</li>
</ol>
</details>

<details>
<summary><strong>Q4 · 如何更改默认启动系统？</strong></summary>
<p>可在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项，也可以在 macOS 的“系统设置 → 通用 → 启动磁盘”中选择启动系统。</p>
</details>

<details>
<summary><strong>Q5 · 升级 macOS 前需要注意什么？</strong></summary>
<p>升级前请备份 EFI 和重要数据，确认项目有对应系统版本的 EFI，并先查看最新 Release 与 Issues。未经验证，不建议直接升级主力系统。</p>
</details>

---

## 重要说明

- **机型限制：** 本项目针对 FL8700JP / X509JP，其他机型请勿直接套用。
- **数据安全：** 安装、分区和升级前，请备份重要数据。
- **SMBIOS 隐私：** 不要公开分享个人序列号、MLB、UUID 等信息。
- **系统来源：** 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
- **使用风险：** Hackintosh 并非 Apple 官方支持方案，系统升级或硬件差异可能导致功能异常。

## 反馈与贡献

如果你遇到问题、发现文档错误，或有新的测试结果，欢迎通过 GitHub 反馈：

<table>
  <tr>
    <td align="center" width="33%">
      <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues">
        <strong>🐛 提交 Issue</strong><br>
        <sub>报告问题 / 分享经验</sub>
      </a>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls">
        <strong>🔧 Pull Request</strong><br>
        <sub>提交改进 / 修正文档</sub>
      </a>
    </td>
    <td align="center" width="33%">
      <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases">
        <strong>📦 Releases</strong><br>
        <sub>下载 EFI / 查看更新</sub>
      </a>
    </td>
  </tr>
</table>

提交问题时，请尽量提供笔记本型号、硬件信息、macOS 版本、EFI 版本、复现步骤和错误截图 / 日志。

## 特别鸣谢

感谢以下项目与开发者提供的工具、驱动和技术资料：

- [OpenCore Install Guide](https://dortania.github.io/OpenCore-Install-Guide/)
- [Acidanthera](https://github.com/acidanthera)
- [Dortania](https://dortania.github.io/)
- [SSDTTime](https://github.com/corpnewt/SSDTTime)
- [MountEFI](https://github.com/corpnewt/MountEFI)
- [ProperTree](https://github.com/corpnewt/ProperTree)
- [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools)
- [Brigadier](https://github.com/corpnewt/brigadier)

---

<div align="center">
  <h3>如果这个项目帮到了你，欢迎点亮 ⭐ Star！</h3>
  <p><a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh">返回项目主页</a>　·　<a href="#目录">返回目录</a></p>
  <sub>Maintained by <a href="https://github.com/bilijp153">bilijp153</a> · MIT License</sub>
</div>
