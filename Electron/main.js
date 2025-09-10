const { app, BrowserWindow, globalShortcut, screen, clipboard } = require('electron');

let win;
let clipboardInterval;
let lastText = "";

function createWindow() {
  const { width } = screen.getPrimaryDisplay().workAreaSize;

  win = new BrowserWindow({
    width: 500,
    height: 400,
    x: width - 500,
    y: 0,
    show: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile("index.html");

  // ❌ Prevent actual close, just hide
  win.on("close", (e) => {
    e.preventDefault();
    win.hide();
  });
}

app.whenReady().then(() => {
  createWindow();

  // ✅ Hotkey F2 toggle
  globalShortcut.register("F2", () => {
    if (!win || win.isDestroyed()) {
      createWindow();
      win.show();
      win.focus();
    } else if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
      win.focus();
    }
  });

  // ✅ Ignore old clipboard
  lastText = clipboard.readText();
  console.log("🚀 Server started. Ignoring current clipboard content.");

  // ✅ Clipboard watcher
  clipboardInterval = setInterval(() => {
    const text = clipboard.readText();
    if (text && text !== lastText) {
      lastText = text;
      console.log("📋 Clipboard Text:", text);

      if (win && !win.isDestroyed()) {
        win.webContents.send("clipboard-update", text);
      }
    }
  }, 1000);
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();

  if (clipboardInterval) {
    clearInterval(clipboardInterval);
    clipboardInterval = null;
    console.log("❌ Clipboard watcher stopped.");
  }
});
