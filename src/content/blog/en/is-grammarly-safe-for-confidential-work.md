---
title: "Is Grammarly safe for confidential work? What happens to your text"
description: "How cloud writing assistants like Grammarly handle your text, what Grammarly says about security, and how to keep confidential work private."
pubDate: 2026-12-01
tags: ["privacy", "grammar", "comparisons"]
draft: true
---

Many people use Grammarly at work, and it helps a lot of writers. But if you write contracts, patient notes or HR emails, a fair question comes up: where does my text go?

This article explains how cloud writing assistants work. Then it sets out what Grammarly says about its own security, with links. At the end, you will find practical steps.

This is general information. It is not legal advice. Your company's rules always come first.

## How cloud writing assistants work

Most writing assistants check your text on the company's own servers. The steps usually look like this:

1. You type in an app, such as your browser, Word or your email.
2. The assistant's extension or desktop app reads the text you are writing.
3. It sends that text over the internet to the company's servers.
4. Software on those servers checks it and sends back suggestions.
5. The app shows the suggestions on your screen.

This design is normal. Large AI models need more computing power than most laptops have.

Two things follow from this design:

- **Your text leaves your PC while you write.** This happens in every app where the assistant is switched on.
- **You depend on the company's security and rules.** How it stores, protects and uses your text matters.

So the question "Is it safe?" really means: "Are this company's controls good enough for this text, under my company's rules?"

## What Grammarly says about security

Everything in this section comes from Grammarly's own pages, checked on 30 November 2026. Policies change, so read the current versions before you decide.

Grammarly's company now uses the name Superhuman, and some help pages carry that name. The Grammarly product keeps its own name.

<!-- VERIFY: the Grammarly / Superhuman company name and how to refer to it; check the footer and about pages linked from https://www.grammarly.com/trust -->

### Where your text is processed and stored

Grammarly says it hosts data in Amazon Web Services (AWS) data centres in the US East region. It says the parts of its system that process data run in its own private network. For its generative AI features, it says your text and context go to "a small set of vetted" AI model providers. It also says those providers may not train on user content. Source: [Grammarly's privacy and security FAQ](https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

Documents you save in the Grammarly Editor stay until you delete them. If you delete your account, Grammarly says those documents are deleted too. Source: [the same FAQ](https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ).

### Encryption

Grammarly says it encrypts all data in transit and at rest. It uses TLS 1.2 in transit and AES-256 encryption at rest. Enterprise customers can use their own encryption keys. Source: [Security at Grammarly](https://www.grammarly.com/security).

### Selling and AI training

Grammarly says it does not sell or monetise user and customer content. Source: [Grammarly Trust Center](https://www.grammarly.com/trust).

Training is a separate question. Grammarly has a setting called **Product Improvement and Training**. According to its [support article on this control](https://support.grammarly.com/hc/en-us/articles/25555503115277):

- It is **on by default** for individual accounts: Free, Premium and single-user Pro.
- It is **off by default** for accounts bought through Grammarly's sales team, and for all Education accounts.
- For multi-user Pro accounts bought on the website, it starts on. Only an admin can turn it off for the whole team.
- When it is off, Grammarly says it won't use your content for training or product improvement. It may still collect data that isn't content, such as writing statistics.

If you use a personal Grammarly account for work, check this setting.

### Certifications

Grammarly lists these on its [security page](https://www.grammarly.com/security):

- SOC 2 (Type 2) and SOC 3 reports
- ISO/IEC 27001, 27017, 27018, 27701 and 42001

Its [FAQ](https://support.grammarly.com/hc/en-us/articles/20916119474829-Privacy-and-security-FAQ) adds that Ernst & Young does the SOC 2 examination each year. It also lists PCI DSS and the EU-U.S. Data Privacy Framework.

A certification means an outside auditor has checked the company's security controls. That is valuable. It doesn't change the basic design: your text is still sent to the company's servers to be checked.

### Controls for businesses

Grammarly's [security page](https://www.grammarly.com/security) lists these controls for business customers:

- Single sign-on (SAML) through your identity provider
- Two-step authentication
- Admin tools to add and remove users and manage roles
- Your own encryption key, and how long people stay logged in

Grammarly's desktop app also has a block list of apps and websites where it is switched off. The list shows items blocked by you and items blocked by an admin.

<!-- VERIFY: the desktop app's Block List (Settings › Block List, "Blocked by you" / "Blocked by admin") and how admins set it; check https://support.grammarly.com/hc/en-us/articles/4406998780813 and link it here -->

### Health data

Grammarly says it complies with HIPAA rules. But it can only sign a Business Associate Agreement (BAA) for its Business Enterprise plans. Its rules say you should not process protected health information without a BAA in place. Source: [Is Grammarly HIPAA compliant?](https://support.grammarly.com/hc/en-us/articles/4403227220237-Is-Grammarly-HIPAA-compliant)

Grammarly's FAQ also says: "We cannot and do not guarantee absolute security." This is an honest statement. No online service can promise that.

## Grammarly's real strengths

To be fair, Grammarly does a lot well:

- **Rewrites for tone and clarity.** It can suggest a more polite, shorter or clearer way to say something.
- **Plagiarism check.** It can compare your text with sources on the web.
- **Many platforms.** It works in browsers, on Windows and Mac, and on phones.
- **A documented security programme.** Few writing tools publish this many outside audits.

<!-- VERIFY: tone rewrites, plagiarism check (which plan) and platform list; check https://www.grammarly.com/plans and https://www.grammarly.com/plagiarism-checker and add links -->

## So, is Grammarly safe for confidential work?

It depends on three things.

**Your company's policy.** Some companies approve Grammarly. Others ban every cloud writing tool. Your company's rule is the one that counts.

**Your plan and settings.** A business plan bought through Grammarly's sales team has training off by default and admin controls. A free personal account has fewer controls, and training is on until you turn it off.

**The kind of text.** For everyday office email, Grammarly's controls may meet your company's needs. Some text may not be allowed in any cloud tool, however good its security. Examples include legal advice under privilege, unreleased financial results, patient data without a BAA, and client work under a contract that bans third-party processing.

## Practical advice

### Check your company's policy first

Ask your IT or security team before you install any writing assistant. Many companies have a list of approved tools. If your company pays for a business plan, use that account for work, and keep your personal account for personal writing.

### Check your settings

If you use Grammarly, open your account settings. Look at **Product Improvement and Training** and decide if you want it on. Also add apps where you write sensitive text to the block list.

### Don't paste these into any online tool

Some text should not go into any online checker, whatever the brand:

- Passwords, keys and account numbers
- Personal data about customers, patients or staff
- Unreleased financial or legal information
- Anything a client has marked as confidential

### Consider an on-device tool

A private grammar checker runs on your own PC. Your text is checked there and never sent to a server. An offline grammar checker is the same idea: it keeps working with no internet.

There are trade-offs. On-device tools need disk space and a reasonably modern PC, and they usually do fewer things than cloud tools. You can test a claim yourself: turn off your internet and see if checking still works.

## Where {product} fits

If you want a Grammarly alternative for Windows that keeps your text on your PC, {product} is one option. It does a smaller job than Grammarly. It fixes English typing slips, spelling, capitals and apostrophes as you type, and it finishes words with Tab.

The AI runs on your own PC, so 0 bytes of what you type are sent anywhere. The app only goes online to download the AI model, get updates and check your licence. It skips password fields, terminals and password managers automatically, and you can exclude any app. It doesn't rewrite for tone or check for plagiarism. You can read [a fair comparison of {product} and Grammarly](/compare/grammarly), with sources for both.
