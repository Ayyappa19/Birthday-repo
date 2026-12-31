/* Original room stays visible; only the cake is composited on it. */
(function() {
  let cakeShown = false, projected = false;
  function notify(step, rect) { window.parent.postMessage({ type: 'birthday-integration', step, rect }, '*'); }
  BDAY.on('phase', function(d) {
    if (d && d.scene === 'dark' && d.phase === 'lit' && !cakeShown) {
      cakeShown = true;
      document.body.classList.add('integration-cake-active');
      notify('cake');
    }
  });
  window.addEventListener('message', function(e) {
    if (e.source !== window.parent || e.data?.type !== 'birthday-integration' || e.data.step !== 'cake-complete') return;
    document.body.classList.remove('integration-cake-active');
    var tape = document.querySelector('[data-ui="dark"] [data-action="play-record"]');
    if (tape && !tape.hidden) tape.focus({preventScroll:true});
  });
  BDAY.on('integration:projection', function(rect) {
    if (projected) return;
    projected = true;
    var el = BDAY.audio && BDAY.audio.el;
    var audio = {
      time: el && isFinite(el.currentTime) ? el.currentTime : 0,
      playing: !!(BDAY.audio && !BDAY.audio.userPaused && BDAY.audio.state() === 'playing'),
      userPaused: !!(BDAY.audio && BDAY.audio.userPaused)
    };
    window.parent.postMessage({ type: 'birthday-integration', step: 'projector', rect: rect, audio: audio }, '*');
    // Hand audio ownership to the parent frame so it never cuts off when the iframe unmounts.
    try { if (el && audio.playing) el.pause(); } catch (e) { /* ignore */ }
  });
})();
