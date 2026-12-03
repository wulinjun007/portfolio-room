// Standalone bridge. Load after site.js or before it, then call openPortfolioDetail(slug).
(function () {
  const script = document.currentScript
  const viewer = new URL('index.html', script && script.src ? script.src : window.location.href)
  const allowed = new Set(['profile', 'ui50', 'zhenhuan', 'danmu', 'skills', 'method', 'detailed', 'videos'])
  let layer = null
  let previousFocus = null
  let previousOverflow = ''

  function close() {
    if (!layer) return
    layer.remove()
    layer = null
    document.body.style.overflow = previousOverflow
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus()
  }

  window.openPortfolioDetail = function (slug) {
    if (!allowed.has(slug)) return false
    if (layer) close()
    previousFocus = document.activeElement
    previousOverflow = document.body.style.overflow
    const frame = document.createElement('iframe')
    frame.title = '作品详情'
    frame.setAttribute('role', 'dialog')
    frame.setAttribute('aria-modal', 'true')
    frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483647;background:transparent;color-scheme:dark'
    const url = new URL(viewer)
    url.searchParams.set('slug', slug)
    frame.src = url.href
    frame.addEventListener('load', () => { try { frame.contentWindow.focus() } catch (_) {} })
    layer = frame
    document.body.style.overflow = 'hidden'
    document.body.appendChild(frame)
    return true
  }
  window.closePortfolioDetail = close
  window.addEventListener('message', (event) => {
    if (layer && event.origin === window.location.origin && event.source === layer.contentWindow && event.data && event.data.type === 'portfolio-detail-close') close()
  })
  window.addEventListener('keydown', (event) => {
    if (layer && event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close() }
  }, true)
})()
