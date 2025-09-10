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
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  if (process.env.NODE_ENV === "development") {
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile("dist/index.html");
  }
}

app.whenReady().then(() => {
  createWindow();

  // ✅ Hotkey F2
  globalShortcut.register('F2', () => {
    if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
      win.focus();
    }
  });

  // ✅ Clipboard watcher
  clipboardInterval = setInterval(() => {
    const text = clipboard.readText();
    if (text && text !== lastText) {
      lastText = text;
      console.log("📋 Clipboard Text:", text);
    }
  }, 1000);
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();

  // ✅ Clipboard watcher stop + reset text
  if (clipboardInterval) {
    clearInterval(clipboardInterval);
    clipboardInterval = null;
    lastText = ""; // 🟢 Reset karega, taake next run pe purana text na dikhe
    console.log("❌ Clipboard watcher stopped and reset.");
  }
});
