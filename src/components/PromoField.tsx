import { useState, type KeyboardEvent } from 'react'
import { useCart } from '../context/CartContext.tsx'
import { findPromo } from '../data/promos.ts'

export function PromoField() {
  const { promoCode, quote, setPromo } = useCart()
  const [draft, setDraft] = useState('')
  const [localMessage, setLocalMessage] = useState<string | null>(null)

  function apply() {
    const code = draft.trim()
    if (!code) return
    if (!findPromo(code)) {
      setLocalMessage('That code isn’t recognized.')
      return
    }
    setLocalMessage(null)
    setPromo(code)
    setDraft('')
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    apply()
  }

  const message = localMessage ?? quote.message

  return (
    <div className="promo">
      <label htmlFor="promo-code">Promo code</label>
      <span className="promo-row">
        <input
          id="promo-code"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          placeholder="STILL10"
        />
        <button type="button" onClick={apply}>
          Apply
        </button>
      </span>
      <p className="promo-hint">Codes: STILL10, HEARTH, FREESHIP.</p>
      {promoCode && (
        <p className="promo-chip">
          <span>{promoCode}</span>
          <button
            type="button"
            onClick={() => {
              setLocalMessage(null)
              setPromo(null)
            }}
          >
            Remove
          </button>
        </p>
      )}
      {message && (
        <p className="promo-message" role="status">
          {message}
        </p>
      )}
    </div>
  )
}
