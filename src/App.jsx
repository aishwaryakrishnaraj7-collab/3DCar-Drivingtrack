import Scene from './Scene'
import './App.css'

function App() {
  return (
    <div style={{ padding: 12, fontFamily: 'Arial, Helvetica, sans-serif' }}>
      <h1>Simple 3D Car Track</h1>
      <p style={{ marginTop: 0 }}>
        Controls: <strong>ArrowLeft</strong>/<strong>A</strong> and <strong>ArrowRight</strong>/<strong>D</strong> to steer,
        <strong> Space</strong> to pause, <strong>R</strong> to reset.
      </p>
      <Scene />
      <p style={{ marginTop: 8, color: '#444' }}>Car moves forward automatically; avoid red obstacles.</p>
    </div>
  )
}

export default App
