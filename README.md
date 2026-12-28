<h1 align="center">Quick Memo for Zotero</h1>

<p align="center">Remember why you saved a paper. Add a one-line reminder right in your Zotero library.</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/sehyunphy/zotero-quick-memo/main/QuickMemo-1.0.3.xpi"><img alt="Download Quick Memo 1.0.3 (.xpi)" src="https://img.shields.io/badge/Download-1.0.3%20.xpi-087E68?style=for-the-badge"></a>
  <img alt="Zotero 10.0.x" src="https://img.shields.io/badge/Zotero-10.0.x-B82C37?style=for-the-badge">
</p>

![Illustrated demo of typing “Compare Fig. 3 with our data” in a paper’s Memo cell and saving it](assets/quick-memo.gif)

<p align="center"><em>Illustrated example · Click a Memo cell, type a reminder, and press Enter.</em></p>

## Get started

1. [Download QuickMemo-1.0.3.xpi](https://raw.githubusercontent.com/sehyunphy/zotero-quick-memo/main/QuickMemo-1.0.3.xpi). If Firefox offers to install it, right-click the link and choose **Save Link As**.
2. In Zotero, open **Tools → Plugins**. Click the gear icon, choose **Install Plugin From File…** and select the downloaded file.
3. Right-click a column heading in your library and enable **Memo**. Click **+ Memo** next to a paper to start typing.

**Upgrading from 1.0.1 or 1.0.2?** Install 1.0.3 over your existing version once. Your memos stay in place, and Zotero will check [this repository](updates.json) for future updates.

## Everyday shortcuts

| To… | Do this |
| --- | --- |
| Add or edit a memo | Click **+ Memo** or the existing text |
| Save | Press <kbd>Enter</kbd> or click outside the editor |
| Cancel an edit | Press <kbd>Esc</kbd> |
| Read a clipped memo | Hover over the text |
| Delete a memo | Clear the text and press <kbd>Enter</kbd> |

## Where do my memos go?

**Memos stay in your local Zotero profile.** They do not sync between computers. Other members of a group library cannot see your memos through Zotero. Back up your profile before switching computers.

Quick Memo stores each reminder by library and item. It leaves bibliographic metadata, the **Extra** field, and Reading Flow data untouched.

<details>
<summary><strong>Compatibility and limits</strong></summary>

- Zotero Desktop 10.0.x. Version 1.0.3 was tested with a simulated item in a headless Zotero 10.0.11 session on Linux. Windows and macOS testing is still welcome.
- Each bibliographic item gets one line of up to 2,000 UTF-16 code units. You can type in multiple languages.
- Attachments and standalone notes have no editable memo cell.

</details>

<details>
<summary><strong>Inspect or build the plugin</strong></summary>

The installer contains [manifest.json](manifest.json) and [bootstrap.js](bootstrap.js). To build a local copy, run this command from the repository root with Python 3.

```sh
python3 -m zipfile -c QuickMemo-local.xpi manifest.json bootstrap.js
```

</details>

## Feedback

[Report a bug or suggest a feature](https://github.com/sehyunphy/zotero-quick-memo/issues/new). For bugs, please include your operating system, Zotero version, and the steps that led to the problem.
