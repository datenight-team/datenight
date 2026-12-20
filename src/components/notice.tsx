'use client'
import { useState } from 'react'
import { X } from 'lucide-react'

export interface NoticeState {
  text: string
  tone?: 'info' | 'error'
  action?: { label: string; run: () => void }
}

/** One message at a time, in the page, with an optional Undo or Try again. */
export function useNotice() {
  const [notice, setNotice] = useState<NoticeState | null>(null)
  const error = (text: string, retry?: () => void) =>
    setNotice({ text, tone: 'error', action: retry && { label: 'Try again', run: retry } })
  return { notice, show: setNotice, error, clear: () => setNotice(null) }
}

export function Notice({ notice, onClear }: { notice: NoticeState | null; onClear: () => void }) {
  return (
    <div role="status" aria-live="polite" className="sticky top-3 z-30">
      {notice && (
        <div
          className={`mb-4 flex items-center gap-2 rounded-lg py-1 pl-4 pr-1 text-base font-medium shadow-lg ${
            notice.tone === 'error' ? 'bg-rose-bg text-rose' : 'bg-success-bg text-success'
          }`}
        >
          <span className="flex-1 py-2">{notice.text}</span>
          {notice.action && (
            <button
              type="button"
              className="h-11 shrink-0 rounded-lg px-3 font-bold underline underline-offset-4"
              onClick={() => {
                onClear()
                notice.action?.run()
              }}
            >
              {notice.action.label}
            </button>
          )}
          <button type="button" aria-label="Dismiss" onClick={onClear} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
