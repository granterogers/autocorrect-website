---
title: "Uninstalling"
description: "How to remove {product} from your PC, delete your settings and the AI model too, and what to do about your Pro subscription first."
section: "Fixing problems"
order: 12
---

You can remove {product} from your PC at any time. It takes a minute.

## Before you uninstall

- **Your subscription:** uninstalling doesn't cancel Pro. To stop paying, cancel on [your account page]({accountUrl}). See [Cancelling and refunds](/docs/cancel-and-refund).
- **Your licence:** to use your licence on another PC later, deactivate this PC first in **Settings › Licence**. See [Moving to a new PC](/docs/new-pc).

<!-- CHECK: the licence system is not in the app yet. Confirm the deactivate step in Settings › Licence. -->

## Uninstall {product}

1. Right-click the {product} icon in the system tray and choose **Quit**.
2. Open Windows **Settings › Apps › Installed apps**. On Windows 10, open **Settings › Apps › Apps & features**.
3. Find {product} in the list.
4. Click **…** next to it (on Windows 10, click the app name), then click **Uninstall**.

<!-- CHECK: the app has no uninstaller yet. Confirm the signed installer adds an entry to Installed apps, and what it removes. -->

## Remove your settings and dictionary

Uninstalling keeps your settings and your dictionary, in case you install {product} again. To delete them too:

1. Open File Explorer.
2. Type `%APPDATA%` in the address bar and press **Enter**.
3. Delete the `{appFolder}` folder.

This also deletes the words and phrases {product} learnt from your typing.

<!-- CHECK: confirm the uninstaller leaves %APPDATA%\{appFolder} in place. -->

## Remove the AI model

The AI model and the AI engine take up several GB. They are kept in a separate folder:

1. Type `%LOCALAPPDATA%` in the File Explorer address bar and press **Enter**.
2. Delete the `{appFolder}` folder.

<!-- CHECK: confirm whether the uninstaller removes the model cache in %LOCALAPPDATA%\{appFolder}\cache. -->

Be careful to delete the right folder. The app itself was in `%LOCALAPPDATA%\Programs\{appFolder}`, which is a different place.

## The Visual C++ runtime

If {product} installed the Microsoft Visual C++ runtime, it stays on your PC. Other programs use it too, so leave it in place.

Still stuck? Email {supportEmail}.
