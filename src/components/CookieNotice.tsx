import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const DISMISS_KEY = 'didehlabs-cookie-notice-dismissed'

const CookieNotice = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      setVisible(sessionStorage.getItem(DISMISS_KEY) !== '1')
    } catch {
      setVisible(true)
    }
  }, [])

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // The notice can still be dismissed for the current render.
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      aria-label="Cookie and browser storage notice"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl items-start gap-4 border border-border bg-background p-4 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-5"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">Cookies and browser storage</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          We use necessary browser storage to remember your display theme and notice dismissal. We do not currently use analytics or advertising cookies.
          <a href="/privacy-policy/#cookies" className="ml-1 font-semibold text-primary underline underline-offset-2">Read our notice</a>.
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="flex h-8 w-8 shrink-0 items-center justify-center text-muted-foreground transition hover:bg-muted hover:text-foreground"
        aria-label="Dismiss cookie notice"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  )
}

export default CookieNotice
