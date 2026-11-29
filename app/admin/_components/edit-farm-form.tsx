'use client'

import { useState, useTransition } from 'react'
import { updateFarm } from '@/app/admin/_actions'

const input = 'adm-input'

export function EditFarmForm({
  farmId,
  name,
  slug,
  directoryProfileId,
  kyfVerified,
  tagline,
  market,
}: {
  farmId: string
  name: string
  slug: string
  directoryProfileId: string
  kyfVerified: boolean
  tagline: string
  market: string
}) {
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const form = e.currentTarget
        const data = new FormData(form)
        const text = (key: string) => (data.get(key) as string | null) ?? ''
        setError(null)
        setSaved(false)
        startTransition(async () => {
          const result = await updateFarm({
            farmId,
            name: text('name'),
            slug: text('slug'),
            directoryProfileId: text('directoryProfileId'),
            kyfVerified: data.get('kyfVerified') === 'on',
            tagline: text('tagline'),
            market: text('market'),
          })
          if (result.ok) setSaved(true)
          else setError(result.error)
        })
      }}
      className="space-y-4 max-w-md"
    >
      <div>
        <label htmlFor="edit-name" className="adm-label">
          Farm name
        </label>
        <input id="edit-name" name="name" type="text" required disabled={pending} defaultValue={name} className={input} />
      </div>
      <div>
        <label htmlFor="edit-slug" className="adm-label">
          Farm stand URL (/f/…)
        </label>
        <input id="edit-slug" name="slug" type="text" required disabled={pending} defaultValue={slug} className={input} />
        <p className="adm-hint">The farm ID stays <code>{farmId}</code>. The directory keeps that.</p>
      </div>
      <div>
        <label htmlFor="edit-directoryProfileId" className="adm-label">
          MABFC directory profile ID
        </label>
        <input
          id="edit-directoryProfileId"
          name="directoryProfileId"
          type="text"
          disabled={pending}
          defaultValue={directoryProfileId}
          placeholder="GUID from the directory mapping"
          className={input}
          spellCheck={false}
        />
        <p className="adm-hint">
          The member&rsquo;s directory profile GUID. Leave it blank and the farm stays out of the directory API.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <input
          id="edit-kyfVerified"
          name="kyfVerified"
          type="checkbox"
          disabled={pending}
          defaultChecked={kyfVerified}
          className="adm-check"
        />
        <label htmlFor="edit-kyfVerified" className="text-sm">
          KYF-verified <span className="adm-muted">(only verified farms get a public stand)</span>
        </label>
      </div>
      <div>
        <label htmlFor="edit-tagline" className="adm-label">
          Tagline (optional)
        </label>
        <input id="edit-tagline" name="tagline" type="text" disabled={pending} defaultValue={tagline} className={input} />
      </div>
      <div>
        <label htmlFor="edit-market" className="adm-label">
          Market (optional)
        </label>
        <input id="edit-market" name="market" type="text" disabled={pending} defaultValue={market} className={input} />
      </div>
      {error && (
        <p role="alert" className="adm-alert">
          {error}
        </p>
      )}
      {saved && (
        <p role="status" className="adm-ok">
          Saved.
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary btn-block">
        {pending ? 'Saving…' : 'Save farm'}
      </button>
    </form>
  )
}
