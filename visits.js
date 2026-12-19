// Basic consent. No Google script or request until a visitor opts in.
(() => {
  const id = 'G-LGLNPKHQJZ'
  const key = 'portfolio-analytics-v1'
  const duration = 180 * 24 * 60 * 60
  const settings = document.querySelector('.privacy-choice')
  if (!settings) return
  const disable = 'ga-disable-' + id
  const restore = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (saved && saved.until > Date.now() && typeof saved.allow === 'boolean') return saved.allow
    } catch { /* Storage is optional. */ }
    return null
  }
  let loaded = false
  let enabled = false
  let saved = restore()
  function stop() {
    window[disable] = true
    enabled = false
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Path=/; Max-Age=0; SameSite=Lax; Secure'
      document.cookie = name + '=; Path=/; Max-Age=0; Domain=' + location.hostname + '; SameSite=Lax; Secure'
    }
  }
  function start() {
    if (enabled || location.hostname !== 'azzarob.github.io') return
    window[disable] = false
    enabled = true
    if (loaded) return
    loaded = true
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    window.gtag = gtag
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    })
    gtag('js', new Date())
    let referringSite = ''
    try { referringSite = new URL(document.referrer).origin } catch { /* Direct visit. */ }
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none', cookie_expires: duration, cookie_update: false,
      cookie_flags: 'SameSite=Lax;Secure',
      page_location: location.origin + location.pathname,
      page_referrer: referringSite
    })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.append(script)
  }
  const panel = document.createElement('section')
  panel.className = 'visits'
  panel.setAttribute('aria-label', 'Optional analytics')
  panel.innerHTML = '<div><strong>Help improve this portfolio?</strong><p>With your permission, Google Analytics uses cookies to measure visits, referral sites and interactions. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></p><p class="duration">Change your choice in Analytics settings below. Choices and cookies last up to 180 days.</p></div><div class="choices"><button type="button">Decline</button><button type="button">Allow analytics</button></div>'
  const [decline, allow] = panel.querySelectorAll('button')
  panel.hidden = saved !== null
  document.body.append(panel)
  settings.hidden = false
  settings.setAttribute('aria-expanded', String(!panel.hidden))
  function show(open) {
    panel.hidden = !open
    settings.setAttribute('aria-expanded', String(open))
    if(open) panel.querySelector('strong').textContent = saved === null ? 'Help improve this portfolio?' : 'Analytics is ' + (saved ? 'on' : 'off')
  }
  settings.onclick = () => { show(true); decline.focus({preventScroll:true}) }
  function choose(allow) {
    const atFooter = settings.getBoundingClientRect().top < innerHeight
    try { localStorage.setItem(key, JSON.stringify({ allow, until: Date.now() + duration * 1000 })) } catch {}
    saved = allow
    show(false)
    if (allow) start()
    else stop()
    if (atFooter) settings.focus({preventScroll:true})
  }
  decline.onclick = () => choose(false)
  allow.onclick = () => choose(true)
  panel.addEventListener('keydown', e => {
    if(e.key === 'Escape') { show(false); settings.focus({preventScroll:true}) }
  })
  const sync = () => {
    saved = restore()
    if (saved === true) start()
    else if (enabled) stop()
    show(saved === null)
  }
  addEventListener('storage', e => { if (!e.key || e.key === key) sync() })
  addEventListener('pageshow', e => { if (e.persisted) sync() })
  if (saved) start()
})()

