---
title: "Installing {product}"
description: "How to download and install {product} on Windows {windowsVersions}. You don't need admin rights, and it starts in the system tray when it's done."
section: "Getting started"
order: 1
---

Installing {product} takes a few steps. You need a Windows PC and an internet connection for the first download.

## Before you start

Check that your PC has:

- Windows {windowsVersions}, 64-bit.
- About {diskGB} GB of free disk space. The AI model is a one-off download of {modelSize}.
- If possible, an {gpuVendor} graphics card ({gpuMinimum}). Other PCs use CPU mode, which works but is slower. See [GPU mode and CPU mode](/docs/gpu-and-cpu-mode).

## Install it

1. Go to the [download page](/download) and click **Download for Windows**.
2. Open the file you downloaded.
3. If Windows shows a blue "Windows protected your PC" message, click **More info**. Check that the publisher is **{publisher}**, then click **Run anyway**. [Read more about this message](/docs/antivirus-smartscreen).
4. Follow the steps on the screen. You don't need admin rights.
<!-- CHECK: the signed installer isn't built yet. Confirm its steps, and that it needs no admin rights. -->
5. When it's done, {product} starts and a welcome window opens. Go on to [First run and the AI model download](/docs/first-run).

Some PCs don't have a Microsoft part that the AI needs, called the Visual C++ runtime. On these PCs, Windows asks you to allow it to be installed. This happens only once.

## Where to find it

{product} lives in the system tray, next to the clock. If you can't see its icon, click the small arrow (**^**) to show hidden icons.

- Double-click the icon to open **Settings**.
- Right-click the icon for **Pause**, **Settings…** and **Quit**.
- You can also open {product} from the Start menu.

It starts by itself when you sign in to Windows. To change this, open **Settings › About** and turn off **Start with Windows**.

## Where it keeps its files

- The app: `%LOCALAPPDATA%\Programs\{appFolder}`
- Your settings and your dictionary: `%APPDATA%\{appFolder}`

Updates never change your settings or your dictionary.

## Updates

{product} gets regular updates without you doing anything. It installs them when you are away from the keyboard, or when you lock your PC. This way it never stops you in the middle of typing. Updates never read or send your typing.

Still stuck? Email {supportEmail}.
