# Quick Memo for Zotero

Keep a one-line reminder next to each paper in your Zotero library. Click **+ Memo** in the item list and type something you want to see the next time you browse the collection.

| Paper | Memo |
| --- | --- |
| Cuk et al. (2004) | Check the antinodal cut before group meeting. |
| Devereaux et al. (1994) | Compare the Raman selection rules with my notes. |

[Download Quick Memo 1.0.3 for Zotero 10.0.x](https://raw.githubusercontent.com/sehyunphy/zotero-quick-memo/main/QuickMemo-1.0.3.xpi)

## Install or upgrade

1. Save the linked file with its `.xpi` extension. If Firefox offers to install it, right-click the link and choose **Save Link As**.
2. In Zotero, open **Tools → Plugins**. Click the gear icon and choose **Install Plugin From File…**.
3. Select the downloaded file. Right-click a column heading in the library and enable **Memo**.

If you use version 1.0.1 or 1.0.2, install this version over it. The plugin ID and memo keys are unchanged. Version 1.0.3 moves update checks to this repository. Install it manually once to use the new [updates.json](updates.json) for future update checks.

## Edit a memo

Click **+ Memo** or an existing memo on a bibliographic item. Press **Enter** or click outside the editor to save. Press **Esc** to cancel. To delete a memo, clear the text and press **Enter**. Hover over a long memo to read it in full.

The editor accepts a single line of up to 2,000 UTF-16 code units. You can write in any language. Attachments and standalone notes have no memo cell.

## Storage and privacy

Memos stay in the current Zotero profile, keyed by library and item. They do not sync across devices or appear in a shared group library for other members. Back up your profile before switching computers. Quick Memo leaves the Extra field and Reading Flow data untouched.

## Build from source

From this directory, run the following command with Python 3.

```sh
python3 -m zipfile -c QuickMemo-local.xpi manifest.json bootstrap.js
```

The archive contains only [manifest.json](manifest.json) and [bootstrap.js](bootstrap.js). Version 1.0.3 was tested in a headless Zotero 10.0.11 session on Linux using a simulated item. Windows and macOS have not been independently tested.
