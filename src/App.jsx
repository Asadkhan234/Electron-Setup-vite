import React, { useEffect, useState } from 'react'

export default function App() {
  const [pong, setPong] = useState('...')

  useEffect(() => {
    // call main process via preload
    if (window.electronAPI?.invoke) {
      window.electronAPI.invoke('ping').then(res => setPong(res))
    }
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Electron + React</h1>
      <p>Main says: <strong>{pong}</strong></p>

      <button onClick={() => window.electronAPI?.invoke('clipboard-write', 'Hello from React')}>
        Write to clipboard
      </button>

      <button onClick={async () => {
        const t = await window.electronAPI?.invoke('clipboard-read')
        alert('Clipboard: ' + (t ?? '(empty)'))
      }}>
        Read clipboard
      </button>
    </div>
  )
}
