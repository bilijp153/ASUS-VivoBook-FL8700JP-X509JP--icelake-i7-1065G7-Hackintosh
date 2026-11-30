<div align="center">

  <img src="./机型效果图/hackintosh-cn.png#gh-light-mode-only" width="260" alt="Hackintosh 项目 Logo">
  <img src="./机型效果图/hackintosh-cndark.png#gh-dark-mode-only" width="260" alt="Hackintosh 项目 Logo">

  <h1>🌷 ASUS VivoBook · Hackintosh 小屋</h1>
  <h3>☁️ FL8700JP / X509JP · Ice Lake · OpenCore</h3>

  <p><em>把熟悉的 VivoBook，打造成一台可爱的 macOS 小电脑 ♡</em></p>

  <p>
    <a href="./README.md">简体中文</a>　✿　
    <a href="./README_繁體中文.md">繁體中文</a>　✿　
    <a href="./README_en.md">English</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/OpenCore-1.0.5-b9a5e8?style=for-the-badge&logo=apple&logoColor=white" alt="OpenCore">
    <img src="https://img.shields.io/badge/macOS-Tahoe%2026-f4a7c5?style=for-the-badge&logo=apple&logoColor=white" alt="macOS Tahoe">
    <img src="https://img.shields.io/badge/Release-v2.6.1-a8c9b8?style=for-the-badge" alt="Release">
    <img src="https://img.shields.io/badge/License-MIT-f6d58b?style=for-the-badge" alt="MIT License">
  </p>

  <p>
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases">
      <img src="https://img.shields.io/badge/🎀_获取_EFI-点我下载-f2a6c7?style=for-the-badge" alt="下载 EFI">
    </a>
    <a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues">
      <img src="https://img.shields.io/badge/💌_问题反馈-欢迎交流-b9a5e8?style=for-the-badge" alt="问题反馈">
    </a>
  </p>
</div>

<div align="center">

> 🐰 **欢迎来到这台 VivoBook 的 macOS 改造记录！**  
> 这里收集了 EFI、硬件适配情况、安装步骤和使用小贴士。  
> 慢慢看，不着急，祝你一次点亮 ✨

</div>

---

## 🍬 小屋目录

<table>
<tr>
<td width="33%" align="center">🌸 <a href="#-认识这台小电脑">认识小电脑</a></td>
<td width="33%" align="center">🎀 <a href="#-efi-下载小站">EFI 下载</a></td>
<td width="33%" align="center">🧸 <a href="#-硬件适配清单">硬件清单</a></td>
</tr>
<tr>
<td align="center">🍓 <a href="#-macos-版本对照">系统版本</a></td>
<td align="center">🪄 <a href="#-安装教程一步一步来">安装教程</a></td>
<td align="center">💬 <a href="#-常见问题小问答">常见问题</a></td>
</tr>
<tr>
<td align="center">📂 <a href="#-efi-文件夹说明">EFI 结构</a></td>
<td align="center">📝 <a href="#-版本更新记录">更新记录</a></td>
<td align="center">💗 <a href="#-反馈与感谢">反馈致谢</a></td>
</tr>
</table>

---

## 🌸 认识这台小电脑

这是一份为 **ASUS VivoBook FL8700JP / X509JP** 准备的 OpenCore EFI 项目，主要围绕 Intel Ice Lake 平台进行适配，记录如何在这台笔记本上安装和使用 macOS。

<table>
<tr>
<td align="center" width="50%" bgcolor="#fff3f8">

### 💻 主人公资料

| 项目 | 信息 |
|:---|:---|
| 笔记本 | ASUS VivoBook FL8700JP / X509JP |
| 处理器 | Intel Core i7-1065G7 |
| 核显 | Intel Iris Plus Graphics G7 |
| 独显 | NVIDIA GeForce MX330 |
| 声卡 | Realtek ALC256 |
| 无线网卡 | Intel Wireless-AC 9461 |
| 触控板 | ELAN1200 |

</td>
<td align="center" width="50%" bgcolor="#f4f0ff">

### ✨ 项目小档案

| 项目 | 信息 |
|:---|:---|
| 引导程序 | OpenCore |
| 当前 Release | v2.6.1 |
| OpenCore | 1.0.5 |
| 最新系统包 | macOS Tahoe 26 |
| 项目作者 | [bilijp153](https://github.com/bilijp153) |
| 项目许可 | MIT |

</td>
</tr>
</table>

> 🐣 **温馨提醒：** 本 EFI 主要面向上述指定机型。同系列笔记本也可能因为屏幕、BIOS、无线网卡或其他硬件批次不同而存在差异，请先核对自己的配置，不要直接盲目套用。

## 🎀 EFI 下载小站

<div align="center">

### 🧁 选好系统，再带走对应的 EFI 包

**当前最新 Release：v2.6.1**

<a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases">
  <img src="https://img.shields.io/badge/前往_GitHub_Releases-查看全部版本-f2a6c7?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Releases">
</a>

</div>

| 🍰 EFI 文件 | 🍎 适用系统 | 📥 |
|:---|:---|:---:|
| EFI-for-Catalina-BigSur.zip | Catalina / Big Sur | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Catalina-BigSur.zip) |
| EFI-for-Monterey.zip | Monterey | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Monterey.zip) |
| EFI-for-Ventura-Sonoma.zip | Ventura / Sonoma | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Ventura-Sonoma.zip) |
| EFI-for-Serquoia.zip | Sequoia | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Serquoia.zip) |
| EFI-for-Tahoe.zip | Tahoe 26 | [下载 ↗](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.6.1/EFI-for-Tahoe.zip) |

> 💡 **下载小提示：** 请按自己准备安装的 macOS 版本选择压缩包。不要把不同系统版本的 EFI 混在一起使用。下载后先保留原始压缩包，方便出现问题时恢复。

## 🧸 硬件适配清单

下面是项目原有说明中记录的适配情况。实际功能可能会受到系统版本、驱动版本和硬件批次影响，建议以自己的实测结果为准。

| 硬件 | 型号 | 状态 | 小备注 |
|:---|:---|:---:|:---|
| 🧠 CPU | Intel i7-1065G7 | 🟢 | Ice Lake 平台 |
| 🖼️ 核显 | Iris Plus Graphics G7 | 🟡 | 原说明注明 HDMI 输出存在限制 |
| 🎮 独显 | NVIDIA MX330 | 🔴 | 不支持，配置中屏蔽 |
| 🔊 声卡 | Realtek ALC256 | 🟢 | 项目记录为支持 |
| 📶 无线网卡 | Intel Wireless-AC 9461 | 🟡 | 原说明注明隔空投送不可用 |
| 🦋 蓝牙 | Intel Bluetooth | 🟢 | 项目记录为支持 |
| 🖱️ 触控板 | ELAN1200 | 🟡 | 偶发无响应 |
| 🔌 Type-C | — | 🟡 | 原说明注明不支持视频输出 |

**状态图例：** 🟢 项目记录支持　🟡 有限制 / 需留意　🔴 不支持

## 🍓 macOS 版本对照

| macOS | Release 中对应的 EFI | 备注 |
|:---|:---|:---|
| Catalina | Catalina / Big Sur | 共用下载包 |
| Big Sur | Catalina / Big Sur | 共用下载包 |
| Monterey | Monterey | 独立下载包 |
| Ventura | Ventura / Sonoma | 共用下载包 |
| Sonoma | Ventura / Sonoma | 共用下载包 |
| Sequoia | Sequoia | 独立下载包 |
| Tahoe 26 | Tahoe | v2.6.1 更新说明包含 Tahoe 支持 |

> ⚠️ 有对应 EFI 压缩包，不代表每一项硬件功能都已经完美验证。升级系统前请先备份，并查看最新 Release 和 Issues。

---

## 🪄 安装教程 · 一步一步来

<div align="center">

### 🧺 开始之前，先准备好这些东西

</div>

| 准备项目 | 用途 / 参考链接 |
|:---|:---|
| macOS 安装介质 | 准备与目标系统对应的安装 U 盘 |
| 对应版本 EFI | 从上面的下载区获取 |
| EFI 挂载工具 | [MountEFI](https://github.com/corpnewt/MountEFI) |
| 配置编辑工具 | [ProperTree](https://github.com/corpnewt/ProperTree) / [OC Auxiliary Tools](https://github.com/ic005k/OCAuxiliaryTools) |
| ACPI 工具 | [SSDTTime](https://github.com/corpnewt/SSDTTime) |

### 🩷 第 1 步：检查 BIOS

项目原安装说明建议检查以下选项。不同 BIOS 版本的菜单名称可能不同：

| BIOS 选项 | 项目建议 |
|:---|:---|
| Secure Boot | Disabled |
| Fast Boot | Disabled |
| DVMT Pre-Allocated | 64 MB（如果 BIOS 提供该选项） |

请先记录原有 BIOS 设置。不要随意修改不理解的选项。

### 💜 第 2 步：下载并备份 EFI

1. 打开 [Releases 页面](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)。
2. 找到与目标 macOS 对应的 EFI 压缩包。
3. 下载后解压到单独文件夹。
4. 保留原始压缩包，并备份电脑中已有的 EFI。

### 💛 第 3 步：按本机情况检查 ACPI

项目原教程包含提取本机 ACPI 的步骤：

1. 使用 [SSDTTime](https://github.com/corpnewt/SSDTTime) 读取、提取本机 ACPI。
2. 对照项目 EFI 中的 ACPI 文件。
3. 确认需要替换或生成的文件后再操作。
4. 修改前备份原始文件。

⚠️ 不要直接把其他电脑的 ACPI 文件照搬过来。不同硬件配置可能不兼容。

### 💚 第 4 步：检查屏幕 EDID

1. 读取自己笔记本屏幕的 EDID 信息。
2. 使用 ProperTree 或 OC Auxiliary Tools 打开 config.plist。
3. 对照项目原有显示配置，确认是否需要调整。
4. 修改前保存一份原始 config.plist。

### 🩵 第 5 步：制作安装 U 盘

1. 准备 macOS 安装介质。
2. 使用可靠的工具制作安装 U 盘。
3. 挂载 U 盘 EFI 分区。
4. 将选好的 EFI 文件放入 EFI 分区。
5. 再次确认文件夹结构正确。

### 💖 第 6 步：启动并安装 macOS

1. 插入安装 U 盘并开机。
2. 进入 BIOS 启动菜单。
3. 选择 U 盘启动。
4. 在 OpenCore 菜单中选择 macOS 安装项。
5. 按照 macOS 安装界面提示完成安装。

### 🌈 第 7 步：迁移 EFI 到硬盘

系统安装完成并确认能够正常启动后：

1. 使用 [MountEFI](https://github.com/corpnewt/MountEFI) 挂载系统磁盘 EFI 分区。
2. 先备份该分区中已有的 EFI 文件夹。
3. 再复制已经验证可启动的 EFI。
4. 重启并确认可以从硬盘正常进入系统。

### 🐻 第 8 步：配置 SMBIOS

使用 ProperTree 或 OC Auxiliary Tools 检查 config.plist 中的 PlatformInfo 配置。

**特别注意：** 序列号、MLB、UUID 等信息应为自己生成的独立数据，不要复制他人的三码，也不要把个人配置公开发布。

### 🗺️ 安装流程小地图

~~~mermaid
flowchart TD
    A[🎀 下载对应 EFI] --> B[📦 备份原有配置]
    B --> C[🧩 检查 ACPI / EDID]
    C --> D[💿 制作安装 U 盘]
    D --> E[🚀 启动 OpenCore]
    E --> F[🍎 安装 macOS]
    F --> G[📂 迁移 EFI]
    G --> H[✨ 检查 SMBIOS 与硬件]
~~~

---

## 📂 EFI 文件夹说明

OpenCore EFI 常见目录结构如下。每个系统版本压缩包中的实际文件可能不同，请以下载到的文件为准。

~~~text
EFI/
├── BOOT/
│   └── BOOTx64.efi
└── OC/
    ├── ACPI/           # 🧩 ACPI 补丁与 SSDT
    ├── Drivers/        # 🛞 UEFI 驱动
    ├── Kexts/          # 🧰 macOS 内核扩展
    ├── Tools/          # 🔧 OpenCore 工具
    └── config.plist    # ⚙️ 核心配置文件
~~~

### 常见 Kext / 驱动小卡片

| 名称 | 作用 |
|:---|:---|
| Lilu.kext | 为其他扩展提供补丁框架 |
| VirtualSMC.kext | 提供 Apple SMC 仿真 |
| WhateverGreen.kext | 图形相关补丁与修复 |
| AppleALC.kext | 音频驱动与布局支持 |
| OpenRuntime.efi | OpenCore 运行时支持 |
| HfsPlus.efi | HFS+ 文件系统读取支持 |

这些是常见组件说明，不代表每个 EFI 包都包含或启用了全部项目。请以对应版本的 config.plist 为准。

## 📝 版本更新记录

### 🌟 v2.6.1

- 更新 OpenCore 至 **1.0.5**
- 增加 macOS 26（Tahoe）支持
- 修复风扇转速相关问题
- 更新 Tahoe 使用的 OpenCore 图标

📦 [查看 v2.6.1 Release 详情](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/tag/v2.6.1)

---

## 💬 常见问题小问答

<details>
<summary>🐾 <strong>触控板偶尔没有反应怎么办？</strong></summary>

项目原说明提到 ELAN1200 触控板可能偶发无响应。可以尝试重新启动，或睡眠后唤醒。如果问题持续出现，请在 Issue 中提供 macOS 版本、EFI 版本和复现步骤。

</details>

<details>
<summary>🖥️ <strong>HDMI 外接显示器没有画面怎么办？</strong></summary>

项目硬件说明注明核显 HDMI 输出存在限制。请先检查显示器、线材和转接器，再核对当前 EFI 的显示配置。不要直接套用其他机型的 framebuffer 参数。

</details>

<details>
<summary>🌙 <strong>启动黑屏或无法进入安装界面怎么办？</strong></summary>

请依次检查 EFI 是否与 macOS 版本对应、BIOS 设置是否正确，以及 ACPI / EDID 是否适用于本机。反馈时尽量附上启动日志、错误截图和 EFI 版本。

</details>

<details>
<summary>⭐ <strong>如何设置默认启动系统？</strong></summary>

可以在 OpenCore 启动菜单中按 Ctrl + Enter 设置默认启动项；也可以在 macOS 的“系统设置 → 通用 → 启动磁盘”中选择启动系统。

</details>

<details>
<summary>🍎 <strong>升级 macOS 前要注意什么？</strong></summary>

请先备份重要数据和 EFI，确认目标系统有对应 EFI，并查看最新 Release 与 Issues。不要在未经验证的情况下直接升级主力系统。

</details>

<details>
<summary>🧩 <strong>可以把 EFI 用在其他 ASUS 笔记本上吗？</strong></summary>

不建议直接使用。本项目针对 FL8700JP / X509JP 的特定硬件配置制作，其他型号需要单独核对 ACPI、显卡、声卡、网卡和屏幕等配置。

</details>

## ⚠️ 使用前请收下这张小纸条

- 💾 **先备份：** 安装、分区、更新系统之前，请备份重要数据和 EFI。
- 🧩 **核对硬件：** 不同批次硬件可能不同，请勿盲目套用。
- 🔐 **保护隐私：** 不要公开自己的 SMBIOS 序列号、MLB、UUID 等信息。
- 🍎 **遵守协议：** 请通过合法渠道获取 macOS 安装资源，并遵守 Apple 软件许可协议。
- 🛠️ **了解风险：** 黑苹果运行于非 Apple 官方硬件环境，可能存在功能缺失或更新后无法启动等问题。

## 💌 反馈与感谢

遇到问题、发现错误或有新的适配经验，欢迎来项目页面交流：

| 想做什么 | 入口 |
|:---|:---|
| 🐛 报告问题 | [提交 Issue](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues) |
| 🔧 参与改进 | [提交 Pull Request](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/pulls) |
| 📦 获取新版本 | [GitHub Releases](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases) |

提交问题时，最好附上：

1. 笔记本具体型号和硬件信息
2. macOS 版本
3. EFI / OpenCore 版本
4. 问题出现的步骤
5. 错误截图或启动日志

### 🌼 特别感谢

感谢以下项目与开发者提供的工具、驱动和知识资料：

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

### 🎀 谢谢你来这台小电脑做客！🎀

如果这个项目帮到了你，欢迎点亮一颗 ⭐ Star 鼓励作者。

<a href="https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh">🏡 回到项目主页</a>　♡　
<a href="#-小屋目录">⬆️ 回到目录</a>

<br><sub>Made with ♡ by <a href="https://github.com/bilijp153">bilijp153</a> · MIT License</sub>

</div>
