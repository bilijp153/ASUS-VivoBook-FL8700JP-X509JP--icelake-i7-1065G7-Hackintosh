<div align="center">

# ASUS VivoBook Hackintosh

**FL8700JP / X509JP · Intel Core i7-1065G7 · Ice Lake**

Bring macOS to VivoBook.

An OpenCore EFI and macOS compatibility project built for the ASUS VivoBook.

[![EFI Release](https://img.shields.io/badge/EFI-v2.7-2563eb?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases)
[![OpenCore](https://img.shields.io/badge/OpenCore-1.0.8-6366f1?style=for-the-badge)](https://github.com/acidanthera/OpenCorePkg)
[![macOS](https://img.shields.io/badge/macOS-Tahoe%2026-7c3aed?style=for-the-badge&logo=apple&logoColor=white)](https://www.apple.com/macos/)

[<strong>Project Website / Downloads ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)
&nbsp; · &nbsp;
[<strong>Complete Installation & Maintenance Guide ↗</strong>](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)
&nbsp; · &nbsp;
[Release History](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)

[简体中文](./README.md) · [繁體中文](./README_繁體中文.md) · [English](./README_en.md)

</div>

---

<div align="center">
  <img src="./机型效果图/computer1.png" width="88%" alt="ASUS VivoBook running macOS">
</div>

## Device Overview

| Item | Configuration |
|:--|:--|
| Laptop | ASUS VivoBook FL8700JP / X509JP |
| CPU | Intel Core i7-1065G7 · Ice Lake |
| iGPU | Intel Iris Plus Graphics G7 |
| dGPU | NVIDIA GeForce MX330 |
| Audio | Realtek ALC256 |
| Wi-Fi | Intel Wireless-AC 9461 |
| Bluetooth | Intel Bluetooth |
| Trackpad | ELAN1200 |
| Bootloader | OpenCore 1.0.8 |

## EFI Downloads

| macOS | EFI Package |
|:--|:--|
| Catalina / Big Sur | [EFI-for-Catalina-BigSur.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Catalina-BigSur.zip) |
| Monterey | [EFI-for-Monterey.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Monterey.zip) |
| Ventura / Sonoma | [EFI-for-Ventura-Sonoma.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Ventura-Sonoma.zip) |
| Sequoia | [EFI-for-Serquoia.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Serquoia.zip) |
| Tahoe 26 | [EFI-for-Tahoe.zip](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases/download/v2.7/EFI-for-Tahoe.zip) |

## v2.7 Release Notes\n\n- Fixed low speaker volume.\n- Added AirDrop support via [ForbiddenItlwm](https://github.com/retropineaple/ForbiddenItlwm) (macOS 14.x–26.x only).\n- Improved the OpenCore picker icon for the Tahoe EFI.\n- Refined USB customization.\n- Updated OpenCore to 1.0.8.\n\n## Compatibility at a Glance

| Component | Status | Notes |
|:--|:--:|:--|
| Intel Iris Plus G7 | Partially working | HDMI output is limited |
| NVIDIA MX330 | Not supported | Disabled in the configuration |
| Realtek ALC256 | Working | Verify actual audio input and output |
| Intel Wi-Fi 9461 | Partially working | AirDrop supported via ForbiddenItlwm on macOS 14.x–26.x |
| Intel Bluetooth | Working | Depends on actual connection testing |
| ELAN1200 | Known issue | May occasionally become unresponsive |
| USB-C | Partially working | Video output is not supported |

## Documentation & Support

- **[Project Website](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/)**: Project overview, device showcase, EFI downloads, and compatibility summary.
- **[Complete Installation Guide](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/guide.html)**: BIOS settings, installation preparation, ACPI / EDID, installation steps, EFI structure, dual boot, and troubleshooting.
- **[Release History](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/releases.html)**: Changelog for all EFI releases.
- **[Acknowledgements & Contact](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/about.html)**: Project team, contact information, and acknowledgements.
- **[Frequently Asked Questions](https://bilijp153.github.io/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/faq.html)**: Search installation and troubleshooting answers by keyword.
- **[Issues](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh/issues)**: Report issues and join the discussion.

> Back up your important data and EFI before installation, disk partitioning, or system upgrades. Generate and safeguard your own SMBIOS information. Hackintosh is not an Apple-supported solution; obtain macOS installation resources through legitimate channels.

<div align="center">

**MADE FOR VIVOBOOK · POWERED BY OPENCORE**

[![Star this project](https://img.shields.io/badge/STAR%20THIS%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/bilijp153/ASUS-VivoBook-FL8700JP-X509JP--icelake-i7-1065G7-Hackintosh)

</div>