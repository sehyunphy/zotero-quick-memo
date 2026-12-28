const namespace = "http://www.w3.org/1999/xhtml";
const prefix = "extensions.quickmemocolumn.v1.";
let registered, active;
function install() {}
function uninstall() {}
function read(key) {
  return Zotero.Prefs.get(prefix + key, true) || "";
}
function provider(item) {
  if (!item?.isRegularItem?.() || !item.key || !item.libraryID) return "";
  const key = item.libraryID + "." + item.key;
  return read(key) + "\u001f" + key;
}
function display(cell, key) {
  const value = read(key);
  cell.textContent = value || "+ Memo";
  cell.style.opacity = value ? "1" : "0.55";
  cell.title = value || "Click to add a one-line memo";
}
function edit(cell, key) {
  if (active && !active(true)) return;
  const doc = cell.ownerDocument, win = doc.defaultView;
  const input = doc.createElementNS(namespace, "input");
  const initial = read(key);
  input.value = initial;
  input.type = "text";
  input.maxLength = 2000;
  input.placeholder = "Type a memo · Enter to save · Esc to cancel";
  input.setAttribute("aria-label", "Memo");
  input.setAttribute("autocomplete", "off");
  input.setAttribute("popover", "manual");
  const box = cell.getBoundingClientRect();
  const width = Math.min(win.innerWidth - 12, Math.max(310, box.width));
  const left = Math.max(4, Math.min(box.left, win.innerWidth - width - 6));
  const top = Math.max(4, Math.min(box.top - 3, win.innerHeight - 36));
  input.style.cssText = 'position:fixed;inset:auto;margin:0;box-sizing:border-box;z-index:2147483647;' +
    'width:'+width+'px;left:'+left+'px;top:'+top+'px;height:32px;padding:4px 9px;' +
    'border:2px solid #508aff;border-radius:6px;background:Field;color:FieldText;' +
    'font:14px system-ui;outline:none;box-shadow:0 3px 12px #0004';
  let composing = false, closed = false;
  function finish(save) {
    if (closed) return true;
    const value = input.value.trim();
    if (save && value !== initial) {
      try {
        if (read(key) !== initial) throw Error("This memo changed in another window. Copy your text and press Esc.");
        if (value) Zotero.Prefs.set(prefix + key, value, true);
        else Zotero.Prefs.clear(prefix + key, true);
      } catch (error) {
        input.style.borderColor = "red";
        input.title = String(error);
        win.setTimeout(() => input.focus(), 0);
        Zotero.logError(error);
        return false;
      }
    }
    closed = true;
    active = null;
    win.removeEventListener("resize", onMove);
    doc.removeEventListener("scroll", onMove, true);
    input.remove();
    if (save) {
      display(cell, key);
      try {
        const view = win.ZoteroPane?.itemsView;
        if (view?.refresh) Promise.resolve(view.refresh()).catch(e => Zotero.logError(e));
      } catch (e) { Zotero.logError(e); }
    }
    return true;
  }
  function onMove(e) { if (e.target !== input && !composing) finish(true); }
  active = finish;
  input.addEventListener("compositionstart", () => composing = true);
  input.addEventListener("compositionend", () => composing = false);
  input.addEventListener("keydown", e => {
    e.stopPropagation();
    if (composing || e.isComposing || e.keyCode === 229) return;
    if (e.key === "Enter" || e.key === "Escape") {
      e.preventDefault();
      finish(e.key === "Enter");
    }
  });
  input.addEventListener("blur", () => finish(true));
  (doc.body || doc.documentElement).appendChild(input);
  try { input.showPopover?.(); } catch (_) {}
  input.focus();
  input.setSelectionRange(initial.length, initial.length);
  win.addEventListener("resize", onMove);
  doc.addEventListener("scroll", onMove, true);
}
function render(index, data, column, first, doc) {
  doc = doc || Zotero.getMainWindow().document;
  const cell = doc.createElementNS(namespace, "span");
  cell.className = "cell " + column.className;
  const match = /\u001f([0-9]+\.[A-Za-z0-9]+)$/.exec(data || "");
  if (!match) return cell;
  const key = match[1];
  display(cell, key);
  cell.style.cursor = "text";
  cell.style.pointerEvents = "auto";
  for (const type of ["mousedown","mouseup","dblclick","click"]) {
    cell.addEventListener(type, e => {
      if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      e.stopPropagation();
      if (type === "mousedown" || type === "dblclick") e.preventDefault();
      if (type === "click") edit(cell, key);
    });
  }
  return cell;
}
async function startup({id}) {
  await Zotero.initializationPromise;
  registered = await Zotero.ItemTreeManager.registerColumn({
    pluginID: id, dataKey: "quickMemo", label: "Memo",
    enabledTreeIDs: ["main"], width: "240", minWidth: 65,
    showInColumnPicker: true, zoteroPersist: ["width","hidden","sortDirection"],
    dataProvider: provider, renderCell: render
  });
}
function shutdown(data, reason) {
  if (active) active(true);
  if (reason !== APP_SHUTDOWN && registered) Zotero.ItemTreeManager.unregisterColumn(registered);
}
