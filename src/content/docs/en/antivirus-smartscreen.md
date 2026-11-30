---
title: "Antivirus and SmartScreen warnings"
description: "Why Windows or your antivirus may warn you about {product}, how to check that the app is safe, and how to let it run on your PC."
section: "Fixing problems"
order: 11
---

Windows or your antivirus may show a warning about {product}. This page explains why, and what to do.

## Why you may see a warning

{product} reads what you type so it can correct it. Then it types the fix for you. Some antivirus tools are careful with any program that does this.

New apps can also show a "Windows protected your PC" message. This message stops when enough people have installed the app. It doesn't mean something is wrong.

{product} is signed, so you can check who made it.
<!-- CHECK: the installer is not signed yet. Confirm before publishing. -->

## "Windows protected your PC"

1. Click **More info**.
2. Check that the publisher is **{publisher}**.
3. Click **Run anyway**.

If the publisher is different, don't run the file. Delete it and download {product} again from the [download page](/download).

## If the app disappears after you start it

Windows Security may have stopped it. To allow it:

1. Open **Windows Security** from the Start menu.
2. Go to **Virus & threat protection › Protection history**.
3. Choose the {product} entry.
4. Choose **Actions › Allow on device**.
5. Start {product} again from the Start menu.

## Stop the warning from coming back (optional)

If Windows Security keeps stopping {product}, you can exclude its folder:

1. Open **Windows Security › Virus & threat protection**.
2. Under **Virus & threat protection settings**, click **Manage settings**.
3. Under **Exclusions**, click **Add or remove exclusions**.
4. Click **Add an exclusion › Folder**.
5. Choose `%LOCALAPPDATA%\Programs\{appFolder}`.

Only exclude this one folder. Keep your antivirus turned on.

## Other antivirus programs

Look for a list called quarantine or history. Find {product} there, restore it and allow it. Your antivirus help pages explain the exact steps.

## Is it safe?

{product} never sends your typing anywhere. The AI runs on your own PC. It only goes online to download the AI model, get updates and check your licence. See [how local AI works](/privacy).

Still stuck? Email {supportEmail}. Tell us the name of your antivirus and the exact warning.
