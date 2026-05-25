import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>SPA Frontend Demo</h1>
      <p>React + Vite + TypeScript</p>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
    </div>
  )
}