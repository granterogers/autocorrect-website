---
title: "GPU mode and CPU mode"
description: "{product} runs its AI on an {gpuVendor} graphics card when it can, and on the processor in CPU mode when it can't. See which mode you use."
section: "Getting started"
order: 3
---

{product} chooses the mode for you. You don't need to change anything. This page explains the two modes and how to see which one your PC uses.

## The two modes

- **GPU mode.** If your PC has an {gpuVendor} graphics card ({gpuMinimum}), the AI runs on the graphics card. This is the fastest mode. A card with {gpuMemoryGB} GB of graphics memory or more works best.
- **CPU mode.** Every other PC uses the main processor, with a smaller AI model. It works, but the sentence clean-up is slower.

## What is the same in both modes

- Instant spelling fixes don't use the AI, so they are just as fast.
- Tab suggestions don't use the AI model either.
- Your typing stays on your PC.

## See which mode you use

1. Double-click the {product} icon in the system tray to open **Settings**.
2. On the **Home** page, look for **Using GPU** and the name of your card, or **Using CPU**.
3. **Typical clean-up time** shows how long a sentence clean-up takes on your PC.

If you see **Graphics card: not known yet**, the AI hasn't loaded yet. Type a few words in any app, then look again.

## Memory

While the AI is loaded, it uses about {aiMemoryGB} GB of ordinary memory. In GPU mode it also uses graphics memory. When you stop typing for a while, {product} gives this memory back. It loads the AI again in a few seconds when you click in a text box or start to type.

To choose how long it waits before it frees the memory, open **Settings › Clean-up** and change **Free the AI's memory after**.

## If clean-ups feel slow

- Games, video tools and other AI apps also use the graphics card. If they use most of its memory, a clean-up can take a few seconds. Close those apps when you don't need them.
- In CPU mode, clean-ups are always slower. Instant fixes and Tab still work at full speed.
- Check **Typical clean-up time** on the **Home** page to compare.

Your typing is never held up while the AI works. If you move on before a clean-up is ready, {product} leaves your text as it is.

Still stuck? Email {supportEmail}.
