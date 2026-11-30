---
title: "Turning it off in an app"
description: "How to stop {product} from correcting in one app, which places it skips by itself, and how to pause it for a short time instead."
section: "Using it"
order: 7
---

You can tell {product} to leave an app alone. It then never changes what you type in that app.

## Places it always skips

You don't need to add these. {product} skips them by itself:

- password fields
- windows that run as administrator
- terminals and code editors
- password managers
- remote desktop apps
- games
- cells in Excel

## Find the app's program name

1. Open the app you want {product} to leave alone.
2. Press **Ctrl+Shift+Esc** to open Task Manager.
3. Go to **Details** and find the app in the list. For example, Notepad is `notepad.exe`.

## Add the app

1. Double-click the {product} icon in the system tray to open **Settings**.
2. Go to **Apps**.
3. Under **Leave another app alone**, type the program name, for example `notepad`. You can leave out `.exe`.
4. Click **Add**.

## Remove an app from the list

Click the **×** next to the app's name. To go back to the original list, click **Restore defaults**.

## Websites

The list works by program. Your web browser is one program. If you add your browser, {product} stops in every website. To stop it for a short time on one website, pause it instead.

## Pause for a short time

Press **{pauseShortcut}**, or click the tray icon once. Nothing you type is changed until you resume. Press **{pauseShortcut}** again, or click the icon again, to resume.

## Apps that correct words themselves

Some apps, such as Word, Outlook and Notepad, correct words themselves. When an app does this, {product} notices and stays out of the way. You don't need to add these apps.

## Apps where nothing happens

{product} works only where the app tells Windows about its text and cursor. Most apps do. Where an app doesn't, {product} does nothing rather than guess.

Still stuck? Email {supportEmail}.
