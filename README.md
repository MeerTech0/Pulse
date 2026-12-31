<div align="center">

<img src="docs/logo.png" width="128" alt="Pulse logo" />

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/wordmark-dark.png" />
  <img src="docs/wordmark-light.png" height="44" alt="Pulse" />
</picture>

<p><strong>A notch and a dock for Windows and Linux.<br />Physics-animated, reactive, and built to replace your taskbar.</strong></p>

[![Latest release](https://shieldcn.dev/badge/release-v1.0.1.svg?logo=lu:Tag)](https://github.com/MeerTech0/Pulse/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/MeerTech0/Pulse/total?logo=github)](https://github.com/MeerTech0/Pulse/releases)
[![License](https://shieldcn.dev/github/license/MeerTech0/Pulse.svg?logo=lu:Scale)](LICENSE)
[![Platform](https://shieldcn.dev/badge/platform-Windows%20%7C%20Linux.svg?logo=lu:Monitor)](#install)

**Windows**: ready to download &nbsp;·&nbsp; **Linux (X11)**: experimental, [build it yourself](docs/linux.md#build-from-source)

<a href="https://github.com/MeerTech0/Pulse/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/buttons/download-dark.webp" /><source media="(prefers-color-scheme: light)" srcset="docs/buttons/download-light.webp" /><img src="docs/buttons/download-dark.webp" width="127" height="40" alt="Download" /></picture></a>

[Website](https://pulsefrog.vercel.app) &nbsp;·&nbsp; [Features](#features) &nbsp;·&nbsp; [Install](#install) &nbsp;·&nbsp; [Settings](SETTINGS.md) &nbsp;·&nbsp; [Report a bug](https://github.com/MeerTech0/Pulse/issues/new/choose)

<br />

<img src="docs/screenshots/desktop-150.webp" width="860" alt="Pulse's notch and dock on a Windows desktop" />

</div>

<br />

> **Antivirus warnings:** Pulse isn't code-signed yet, so some antivirus programs may flag the installer as a trojan or malware — a false positive that happens to unsigned open-source apps. Pulse is fully open source: anyone can read the code line by line and compile it themselves. There is no telemetry and no tracking in it.

## Features

| What you get | How |
| --- | --- |
| **A notch that does things** | Music, a Control Center you arrange yourself, status, a calendar and a file shelf in one spring-animated island. |
| **A dock that replaces your taskbar** | Mirrors your real taskbar, same pinned apps and order, and can keep following it while holding extra pins of its own. Real icons and names, a dot on apps that want your attention, and on several monitors each dock can list only its own apps. |
| **Its own Start menu** | Opens with the Windows key, in three styles: a familiar menu that grows out of the dock, a full screen list with a live view of your open windows, or a small search bar with quick commands. Or keep the one from Windows. |
| **Native where it counts** | The tray opens the real Windows flyout, and Quit ends an app like Task Manager's End task. |
| **Out of your way** | Fixed, Smart or Peek modes, and both stay hidden over fullscreen games, with a game mode that also removes the input hooks. |
| **Made for your setup** | Every monitor, one monitor, or a specific one. Solid, glass or Material You styles with your own accent color, and an optional winter theme. English, Turkish, German, Spanish, French, Polish, Arabic and Simplified Chinese. Every option lives in a plain `settings.json`. |
| **Light on the system** | Audio capture, cursor tracking and thumbnail work pause themselves when nothing needs them. |

<div align="center">
<table>
  <tr>
    <td align="center"><img src="docs/screenshots/island.webp" width="420" alt="The Pulse notch" /></td>
    <td align="center"><img src="docs/screenshots/dock.webp" width="420" alt="The Pulse dock" /></td>
  </tr>
  <tr>
    <td align="center"><sub>The notch</sub></td>
    <td align="center"><sub>The dock</sub></td>
  </tr>
</table>
</div>

## Documentation

Every feature, every setting, shortcuts, troubleshooting and how to connect your own AI agent is documented in this repository: the full settings list is in [SETTINGS.md](SETTINGS.md), the AI agent guide is in [docs/agents.md](docs/agents.md), and Linux notes are in [docs/linux.md](docs/linux.md).

## Install

1. Download the installer from the [latest release](https://github.com/MeerTech0/Pulse/releases/latest).
2. Choose **Just me** or **All users**. An all-users install asks for administrator permission once.
3. Pulse starts with a short splash, then the notch and dock appear together.

Pulse updates itself: a green dot on the notch means an update is ready, and **Auto Update** in **Settings › About** installs it for you. Turn on **Get pre-releases** there to receive early builds before the weekly release. **Uninstall** from Windows Settings › Apps or from **Settings › About**, either puts your taskbar back.

<details>
<summary>Verify your download</summary>

<br />

Only download Pulse from the [releases page](https://github.com/MeerTech0/Pulse/releases) of this repository. Each release has a `SHA256SUMS.txt`. Compare the output of this command with the matching line:

```powershell
Get-FileHash .\Pulse-Setup-<version>.exe -Algorithm SHA256
```

</details>

### Linux

Pulse also runs on X11 desktops such as Cinnamon (Linux Mint), MATE, Xfce and GNOME on Xorg. There's no Linux download yet, so you build it yourself. See [docs/linux.md](docs/linux.md) for what's supported, the tools it uses and how to build it.

## Usage

**Notch panels.** Scroll or swipe on the notch to change panel. Settings > Notch can open it on a click instead of on hover, move it left or right, and set a shortcut that opens it and switches panels.

| Panel | What it does |
| --- | --- |
| **Music** | Album art, track info, playback controls, a visualizer, a switch between several playing apps, and a click on the song title to open the player. |
| **Control Center** | Wi-Fi (with sign-in for networks that need a login page), Bluetooth, Do Not Disturb, Night light, volume and brightness, and a volume slider and mute button for each app. Drag tiles, buttons and sliders into your own layout. |
| **Status** | Battery (hidden on desktops without one), the battery of connected Bluetooth devices, weather with a five day forecast, system use and the keyboard language, in a layout you choose. |
| **Calendar** | Day, week, month and agenda views, your own events and a to-do list, a countdown timer with presets, a stopwatch, an optional Pomodoro timer, and calendar links or several CalDAV accounts. |
| **Shelf** | Drop files or text on the notch and drag them out later. |

**Notch menu.** Right-click the notch for settings, the calendar, visibility modes, restart and quit.

**Start menu.** Pick a style in Settings > Dock > Buttons and previews. In the search bar style you can also type commands such as `timer 10`, `volume 30` or `night light on`. If Pulse isn't running or doesn't answer, the Windows Start menu opens as usual.

**Themes.** Solid, frosted, liquid glass and Material You, plus a winter and a New Year theme. On December 31 the notch counts down to midnight on your own clock, with fireworks.

**Notch pop-ups.** Optionally, the notch can show the new song when the track changes and say when an audio device connects or disconnects.

**AI agents.** Turn on Settings > Notch > AI agents and the notch shows what an agent is doing, with a mascot and Allow or Deny buttons. Claude Code works out of the box. To connect your own tool, see the [agent guide](docs/agents.md).

**Visibility modes.** The notch and the dock each have their own.

| Mode | Behavior |
| --- | --- |
| **Fixed** | Always visible. The dock reserves screen space like a normal taskbar. |
| **Smart** | Hides when another window overlaps it and reveals on hover. |
| **Peek** | Hidden until the cursor reaches the screen edge, or a media event arrives. |

In Smart and Peek both stay hidden, and click-through, while a fullscreen app is in front.

**Multiple monitors.** Under **Show On**, pick **Primary Monitor** (the default), **All Monitors** or a **Specific Monitor** for the dock and the notch separately. Each extra monitor gets its own windows, so **All Monitors** uses more memory than a single display.

## Troubleshooting

<details>
<summary><b>The dock shows over my game</b></summary>

<br />

Pulse hides the dock and notch over a fullscreen window that covers the whole monitor, in Smart and Peek. Fixed mode stays visible by design. If something still appears, open an issue with the game and its display mode (fullscreen, borderless or windowed).

</details>

<details>
<summary><b>The Windows taskbar did not come back</b></summary>

<br />

Start Pulse again, it restores the taskbar on launch even after a crash. Uninstalling from Windows Settings › Apps or from **Settings › About** brings it back too.

</details>

<details>
<summary><b>Pulse uses a lot of memory</b></summary>

<br />

Every window runs in its own WebView2 process, so each monitor adds a notch and a dock. Set **Show On** to one monitor to cut it down.

</details>

<details>
<summary><b>Brightness does not change on my external monitor</b></summary>

<br />

External monitors are controlled over DDC/CI. Turn DDC/CI on in the monitor's own menu, and connect it directly if you use a dock or adapter, since some do not pass it on.

</details>

<details>
<summary><b>Something else is broken</b></summary>

<br />

Open **Settings › Diagnostics › Copy Diagnostics** and paste the result into a [bug report](https://github.com/MeerTech0/Pulse/issues/new/choose). It includes your versions, monitors and recent log.

</details>

## Build from source

You need [Rust](https://rustup.rs/) and [Bun](https://bun.sh/). On Linux also install the WebKitGTK build packages listed in [docs/linux.md](docs/linux.md#build-from-source).

```bash
git clone https://github.com/MeerTech0/Pulse.git
cd Pulse
bun install
bun run tauri dev
```

`bun run tauri build` makes a release build. Before a pull request, read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Pulse is free software released under the [GNU General Public License v3.0](LICENSE).

Pulse is a rebrand of [Nectar](https://github.com/sonder-studio/Nectar), originally created by kua8 at Sonder Studio. Thank you for the foundation this was built on.

<br />

<div align="center">
  Made with ❤️ by <a href="https://github.com/MeerTech0">MeerTech0</a>
</div>
