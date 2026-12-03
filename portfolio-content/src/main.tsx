import { useCallback, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { WORKS } from './data/works'
import { WorkDetail } from './ui/Works'
import './styles.css'
import './viewer.css'

const slug = new URLSearchParams(window.location.search).get('slug') || ''
const section = WORKS.sections.find((entry) => entry.id === slug || entry.items?.some((item) => item.slug === slug))
const item = section?.items?.find((entry) => entry.slug === slug) || section?.items?.[0]

function Viewer() {
  const close = useCallback(() => {
    if (window.parent !== window) window.parent.postMessage({ type: 'portfolio-detail-close' }, window.location.origin)
    else window.history.back()
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  if (!item) return <div className="viewer-error" role="alert">未找到作品。<button onClick={close}>返回</button></div>
  return <WorkDetail item={item} data={WORKS} onClose={close} />
}

createRoot(document.getElementById('root')!).render(<Viewer />)
