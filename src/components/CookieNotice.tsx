import { useState } from 'react'
import { X } from 'lucide-react'

const CookieNotice = () => {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <aside
      aria-label="Cookie and browser storage notice"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl items-start gap-4 border border-border bg-background p-4 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-5"
      role="status"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">Cookies and browser storage</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          This site does not currently use analytics, advertising or social-media tracking cookies. We use browser local storage only to remember your display-theme preference.
          <a href="/privacy-policy/#cookies" className="ml-1 font-semibold text-primary underline underline-offset-2">Read the details</a>.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="flex h-8 w-8 shrink-0 items-center justify-center text-muted-foreground transition hover:bg-muted hover:text-foreground"
        aria-label="Dismiss storage notice"
      >
        <X className="h-4 w-4" />
      </button>
    </aside>
  )
}

export default CookieNotice
