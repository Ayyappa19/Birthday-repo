import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

// Add your own recording URL (for example /voice/surprise.mp3) when ready.
const voiceUrl = ''

export default function SecretEnding({onReplay}) {
  const [status,setStatus] = useState('ready')
  const [progress,setProgress] = useState(0)
  const audio = useRef(null)
  useEffect(()=>{
    window.scrollTo(0,0)
    const el = audio.current
    return ()=>{
      el?.pause()
      window.dispatchEvent(new CustomEvent('birthday-voice-state',{detail:{playing:false,resume:true}}))
    }
  },[])
  async function listen(){
    if(!voiceUrl){setStatus('missing');return}
    if(status==='playing'){
      audio.current.pause()
      setStatus('paused')
      window.dispatchEvent(new CustomEvent('birthday-voice-state',{detail:{playing:false,resume:true}}))
      return
    }
    try{
      window.dispatchEvent(new CustomEvent('birthday-voice-state',{detail:{playing:true}}))
      await audio.current.play()
      setStatus('playing')
    }catch{setStatus('error')}
  }
  return <main className="secret-ending">
    <div className="secret-stars" aria-hidden="true"/>
    <section className="secret-card">
      <div className="secret-kicker">Just between us</div>
      <h1>Wait…<br/>there’s one more thing.</h1>
      <p>Something I couldn't put into pictures or letters.<br/>This time, just my voice.</p>
      {voiceUrl && <audio ref={audio} src={voiceUrl} preload="none" onTimeUpdate={()=>setProgress(audio.current.duration ? audio.current.currentTime/audio.current.duration*100 : 0)} onEnded={()=>setStatus('ended')} />}
      <div className={'voice-recorder'+(status==='playing'?' is-playing':'')}>
        <div className="rec-brand">MEMORIES <span>STEREO • 01</span></div>
        <div className="cassette">
          <div className="cassette-label">a little piece of my heart <small>SIDE A</small></div>
          <div className="tape-window">
            <div className="tape-reel"><i/><i/><i/></div><div className="tape-strip"/>
            <div className="tape-reel"><i/><i/><i/></div>
          </div>
          <div className="cassette-foot">♡ FOR YOU ♡</div>
        </div>
        <div className="rec-progress"><div style={{width:progress+'%'}}/></div>
        <div className="rec-controls">
          <span className="rec-led"/>
          <button type="button" className="secret-play" onClick={listen} aria-label={status==='playing'?'Pause voice message':'Play voice message'}>{status==='playing'?'Ⅱ':'▶'}</button>
          <span>{status==='playing'?'PLAYING':status==='paused'?'PAUSED':'PLAY'}</span>
        </div>
      </div>
      <p className="secret-status" role="status">{status==='missing'?'Preview only — your personal recording will be added here.':status==='playing'?'Listening…':status==='ended'?'Happy Birthday. ♡':status==='error'?'The recording could not play. Try again.':'A little surprise, just for you.'}</p>
      {(status==='missing'||status==='ended'||status==='error') && <div className="secret-finish"><h2>Happy Birthday. ♡</h2><p>Thank you for being part of my world.</p><button onClick={onReplay}>Relive the memories ↻</button></div>}
      <Link to="/scrapbook" className="secret-back">Back to the scrapbook</Link>
    </section>
  </main>
}
