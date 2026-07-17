import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router'
import Lenis from 'lenis'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    const lenis = new Lenis()
    ;(window as any).lenis = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <BrowserRouter basename="/">
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App