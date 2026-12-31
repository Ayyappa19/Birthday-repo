import { useEffect, useRef, useState } from 'react'
import './App.css'
import './LoveLetter.css'
import './BookCanvas.css'
import './Integration.css'
import { createMemoryRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import LoveLetter from './pages/LoveLetter'
import Scrapbook from './pages/Scrapbook'
import Test from './pages/Test'
import OpeningAnimation from './components/OpeningAnimation'
import SecretEnding from './pages/SecretEnding'

function newRouter() {
  return createMemoryRouter(createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='love-letter' element={<LoveLetter />} />
      <Route path='scrapbook' element={<Scrapbook />} />
      <Route path='secret' element={<SecretEnding onReplay={() => window.dispatchEvent(new Event('birthday-replay'))} />} />
      <Route path='test' element={<Test />} />
    </Route>
  ))
}

export default function App() {
  const frame = useRef(null)
  const bgAudio = useRef(null)
  const musicUserPausedRef = useRef(false)
  const timers = useRef([])
  const stage = useRef('opening')
  const [view, setView] = useState('opening')
  const [cake, setCake] = useState(false)
  const [animateOut, setAnimateOut] = useState(false)
  const [projection, setProjection] = useState(null)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [run, setRun] = useState(0)
  const [router, setRouter] = useState(newRouter)

  function toggleMusic() {
    const el = bgAudio.current
    if (!el) return
    if (!el.paused) {
      el.pause()
      setMusicPlaying(false)
      musicUserPausedRef.current = true
    } else {
      el.volume = 0.78
      musicUserPausedRef.current = false
      el.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
    }
  }

  useEffect(() => {
    function later(fn, ms) {
      const id = window.setTimeout(() => {
        timers.current = timers.current.filter(t => t !== id)
        fn()
      }, ms)
      timers.current.push(id)
    }
    function receive(e) {
      if (e.source !== frame.current?.contentWindow || e.data?.type !== 'birthday-integration') return
      if (e.data.step === 'cake' && stage.current === 'opening') {
        stage.current = 'cake'
        setAnimateOut(false); setCake(true)
        later(() => setAnimateOut(true), 8400)
        later(() => {
          setCake(false)
          stage.current = 'after-cake'
          frame.current?.contentWindow?.postMessage({ type: 'birthday-integration', step: 'cake-complete' }, '*')
        }, 9400)
      } else if (e.data.step === 'projector' && stage.current === 'after-cake') {
        stage.current = 'transition'
        // Respect the user's music choice; never block or force audio playback.
        const a = e.data.audio
        const el = bgAudio.current
        const pausedByUser = !!a?.userPaused
        musicUserPausedRef.current = pausedByUser
        if (el && !pausedByUser && a?.playing) {
          el.volume = 0.78
          try { if (Number.isFinite(a.time) && a.time > 0) el.currentTime = a.time } catch { /* ignore */ }
          el.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
        } else {
          if (el && !el.paused) el.pause()
          setMusicPlaying(false)
        }
        // The source frame reports the actual on-wall projection bounds, normalized to the viewport.
        const raw = e.data.rect
        const valid = raw && ['left','top','width','height'].every(k => Number.isFinite(raw[k])) && raw.width > 0 && raw.height > 0
        setProjection(valid ? raw : { left: .25, top: .2, width: .5, height: .5 })
        later(() => {
          setView('main')
          setProjection(null)
          stage.current = 'main'
          window.scrollTo(0,0)
        }, 1800)
      }
    }
    function handleVoice(e) {
      const el = bgAudio.current
      if (!el) return
      if (e.detail?.playing) {
        if (!el.paused) el.pause()
        setMusicPlaying(false)
      } else if (e.detail?.resume && !musicUserPausedRef.current && stage.current === 'main') {
        el.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
      }
    }
    function replay() {
      timers.current.forEach(clearTimeout); timers.current = []
      const el = bgAudio.current
      if (el) { el.pause(); try { el.currentTime = 0 } catch { /* ignore */ } }
      musicUserPausedRef.current = false
      setMusicPlaying(false)
      stage.current = 'opening'
      setCake(false); setAnimateOut(false); setProjection(null)
      setRouter(newRouter()); setView('opening'); setRun(r => r+1)
      window.scrollTo(0,0)
    }
    window.addEventListener('message', receive)
    window.addEventListener('birthday-replay', replay)
    window.addEventListener('birthday-voice-state', handleVoice)
    return () => {
      window.removeEventListener('message', receive)
      window.removeEventListener('birthday-replay', replay)
      window.removeEventListener('birthday-voice-state', handleVoice)
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
  }, [])
  return <>
    <audio ref={bgAudio} src="/opening/assets/audio/happy-birthday.wav" loop preload="auto" aria-hidden="true" />
    {view === 'opening' && <iframe ref={frame} key={run} title="Birthday opening — Shizu-ka" className="integrated-opening"
      src={window.__SHIZU_DOC ? undefined : '/opening/index.html'}
      srcDoc={window.__SHIZU_DOC}
      inert={cake || !!projection}
      style={{pointerEvents:cake || projection ? 'none' : 'auto'}} />}
    {cake && <div className="integrated-cake"><OpeningAnimation animateOut={animateOut} embedded /></div>}
    {(view === 'main' || projection) && <div
      className={projection ? 'integrated-world is-projecting' : 'integrated-world'}
      inert={!!projection}
      style={projection ? {'--project-x': `${projection.left*100}%`, '--project-y': `${projection.top*100}%`,
        '--project-w': projection.width, '--project-h': projection.height} : undefined}>
      <RouterProvider router={router} />
    </div>}
    {view === 'main' && (
      <button
        type="button"
        className={`bg-music-toggle${musicPlaying ? ' is-playing' : ''}`}
        onClick={toggleMusic}
        aria-label={musicPlaying ? 'Pause birthday music' : 'Play birthday music'}
        title={musicPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="bg-music-toggle__icon" aria-hidden="true">{musicPlaying ? '♪' : '🔇'}</span>
        <span className="bg-music-toggle__label">{musicPlaying ? 'Music on' : 'Music off'}</span>
      </button>
    )}
  </>
}
