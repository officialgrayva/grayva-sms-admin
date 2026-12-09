// [SHARED] — the one confirm dialog used everywhere instead of window.confirm
import React, { useEffect, useId, useRef } from 'react'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { COLORS } from '../theme'
import { Button } from './ui'

const TONES = {
  red: { Icon: AlertTriangle, bg: '#FBEAEA', color: COLORS.red, button: 'red' },
  green: { Icon: CheckCircle2, bg: '#E8F5EE', color: COLORS.green, button: 'green' },
  amber: { Icon: AlertTriangle, bg: '#FBF1E1', color: COLORS.amber, button: 'navy' },
  navy: { Icon: Info, bg: '#EDF2FA', color: COLORS.navyAccent, button: 'navy' },
}

export default function ConfirmModal({
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  tone = 'red',
  onConfirm,
  onCancel,
  loading = false,
}) {
  const titleId = useId()
  const cancelRef = useRef(null)
  const palette = TONES[tone] || TONES.red
  const { Icon } = palette

  useEffect(() => {
    cancelRef.current?.focus()
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !loading) onCancel?.()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [loading, onCancel])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 grayva-fade-in"
      style={{ backgroundColor: 'rgba(11,21,38,0.58)', backdropFilter: 'blur(2px)' }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onCancel?.()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-busy={loading}
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
        style={{ border: `1px solid ${COLORS.border}` }}
      >
        <div className="flex items-start gap-3.5">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: palette.bg }}
          >
            <Icon size={18} style={{ color: palette.color }} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 id={titleId} className="text-base font-semibold" style={{ color: COLORS.textPrimary }}>
              {title}
            </h3>
            {message && (
              <p className="mt-1.5 text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                {message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: COLORS.textPrimary, border: `1px solid ${COLORS.border}`, backgroundColor: '#fff' }}
          >
            Cancel
          </button>
          <Button variant={palette.button} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
