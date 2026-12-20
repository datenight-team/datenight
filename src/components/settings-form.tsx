// src/components/settings-form.tsx
'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Users, Clapperboard, Download, Tv, Bot, Play, Eye, EyeOff, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { send } from '@/lib/api'

interface Field {
  key: string
  label: string
  sensitive?: boolean
  placeholder?: string
  hint?: string
  hintUrl?: string
  hintLinkText?: string
  hintSuffix?: string
  badge?: 'required' | 'optional'
}

interface Row {
  fields: Field[]
}

interface Section {
  title: string
  icon: LucideIcon
  description?: string
  rows: Row[]
}

const SECTIONS: Section[] = [
  {
    title: 'General',
    icon: Users,
    rows: [
      {
        fields: [
          { key: 'user1_name', label: 'User 1 Name', placeholder: 'User 1', hint: 'Name shown on rating buttons' },
          { key: 'user2_name', label: 'User 2 Name', placeholder: 'User 2', hint: 'Name shown on rating buttons' },
        ],
      },
    ],
  },
  {
    title: 'TMDB',
    icon: Clapperboard,
    description: 'Required for Add Movie',
    rows: [
      {
        fields: [
          {
            key: 'tmdb_api_key',
            label: 'API Key',
            sensitive: true,
            badge: 'required',
            hint: 'Get a free key at',
            hintUrl: 'https://developer.themoviedb.org/docs/getting-started',
            hintLinkText: 'themoviedb.org',
          },
        ],
      },
    ],
  },
  {
    title: 'Seerr',
    icon: Download,
    description: 'Optional — for auto-requesting downloads',
    rows: [
      {
        fields: [
          { key: 'seerr_url', label: 'Server URL', placeholder: 'http://seerr:5055', hint: 'Internal server URL (for API calls)' },
          { key: 'seerr_public_url', label: 'Public URL', placeholder: 'http://192.168.1.x:5055', hint: 'Browser-accessible URL for links in UI', badge: 'optional' },
        ],
      },
      {
        fields: [
          { key: 'seerr_api_key', label: 'API Key', sensitive: true, hint: 'Settings → API Key in Seerr UI' },
          { key: 'seerr_concurrency', label: 'Concurrency', placeholder: 'blank = unlimited, 0 = disabled', hint: 'Max concurrent auto-requests', badge: 'optional' },
        ],
      },
    ],
  },
  {
    title: 'Plex',
    icon: Tv,
    description: 'Optional — for Date Night collection sync',
    rows: [
      {
        fields: [
          { key: 'plex_url', label: 'Server URL', placeholder: 'http://plex:32400' },
          { key: 'plex_token', label: 'Token', sensitive: true },
        ],
      },
    ],
  },
  {
    title: 'Anthropic',
    icon: Bot,
    description: 'Optional — for Recommendations feature',
    rows: [
      {
        fields: [
          {
            key: 'anthropic_api_key',
            label: 'API Key',
            sensitive: true,
            placeholder: 'sk-ant-…',
            hint: 'Get a key at',
            hintUrl: 'https://console.anthropic.com/',
            hintLinkText: 'console.anthropic.com',
            hintSuffix: '— leave blank to disable recommendations.',
          },
        ],
      },
    ],
  },
]

interface StreamingProviderOption {
  providerId: number
  providerName: string
  logoPath: string
}

interface SettingsFormProps {
  initialValues: Record<string, string>
  redirectTo?: string
  submitLabel?: string
}

export function SettingsForm({
  initialValues,
  redirectTo,
  submitLabel = 'Save Settings',
}: SettingsFormProps) {
  const router = useRouter()
  const [values, setValues] = useState<Record<string, string>>(initialValues)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<'saved' | 'failed' | null>(null)
  const [providers, setProviders] = useState<StreamingProviderOption[]>([])
  // tracks which region the current providers list was fetched for;
  // differs from `region` while a fetch is in flight → derived loading state
  const [loadedRegion, setLoadedRegion] = useState<string | null>(null)

  const region = values.streaming_region || 'US'
  const loadingProviders = loadedRegion !== region
  useEffect(() => {
    fetch(`/api/streaming-providers?region=${encodeURIComponent(region)}`)
      .then((r) => r.json())
      .then((data) => { setProviders(data); setLoadedRegion(region) })
      .catch(() => { setProviders([]); setLoadedRegion(region) })
  }, [region])

  function set(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }))
  }

  function toggleReveal(key: string) {
    setRevealed((r) => ({ ...r, [key]: !r[key] }))
  }

  function getSelectedProviderIds(): number[] {
    try {
      return JSON.parse(values.streaming_services || '[]')
    } catch {
      return []
    }
  }

  function toggleProvider(providerId: number) {
    const current = getSelectedProviderIds()
    const updated = current.includes(providerId)
      ? current.filter((id) => id !== providerId)
      : [...current, providerId]
    set('streaming_services', JSON.stringify(updated))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setResult(null)
    try {
      await send('/api/settings', 'PUT', values)
      setResult('saved')
    } catch {
      setResult('failed')
      return
    } finally {
      setSaving(false)
    }
    if (redirectTo) router.push(redirectTo)
  }

  return (
    <form onSubmit={handleSubmit}>
      {SECTIONS.map((section) => (
        <div
          key={section.title}
          className="border-t py-6 first:border-t-0 first:pt-0"
        >
          <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
            <section.icon className="h-5 w-5 self-center text-muted-foreground" aria-hidden="true" />
            <h2 className="text-xl font-bold">{section.title}</h2>
            {section.description && (
              <span className="text-sm text-muted-foreground">{section.description}</span>
            )}
          </div>
          <div className="flex flex-col gap-4">
            {section.rows.map((row) => (
              <div
                key={row.fields.map((f) => f.key).join('-')}
                className={row.fields.length === 2 ? 'grid grid-cols-1 gap-5 sm:grid-cols-2' : 'grid grid-cols-1'}
              >
                {row.fields.map((field) => (
                  <div key={field.key} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor={field.key}
                        className="text-base font-bold"
                      >
                        {field.label}
                      </label>
                      {field.badge === 'required' && (
                        <span className="rounded-full bg-downloading-bg px-2 py-0.5 text-xs font-bold text-downloading">
                          required
                        </span>
                      )}
                      {field.badge === 'optional' && (
                        <span className="rounded-full px-2 py-0.5 text-xs font-bold bg-muted text-muted-foreground">
                          optional
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <Input
                        id={field.key}
                        type={field.sensitive && !revealed[field.key] ? 'password' : 'text'}
                        value={values[field.key] ?? ''}
                        onChange={(e) => set(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        className={field.sensitive ? 'pr-12' : ''}
                      />
                      {field.sensitive && (
                        <button
                          type="button"
                          onClick={() => toggleReveal(field.key)}
                          className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-primary"
                          aria-label={`${revealed[field.key] ? 'Hide' : 'Show'} ${field.label}`}
                        >
                          {revealed[field.key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                    {(field.hint || field.hintUrl) && (
                      <p className="text-sm text-muted-foreground">
                        {field.hint}{field.hint && field.hintUrl ? ' ' : ''}
                        {field.hintUrl && (
                          <a
                            href={field.hintUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-foreground underline underline-offset-4"
                          >
                            {field.hintLinkText ?? field.hintUrl}
                          </a>
                        )}
                        {field.hintSuffix ? ` ${field.hintSuffix}` : ''}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Streaming section — custom layout (provider checkboxes don't fit the text-field pattern) */}
      <div className="border-t py-6 first:border-t-0 first:pt-0">
        <div className="mb-4 flex flex-wrap items-baseline gap-x-3">
          <Play className="h-5 w-5 self-center text-muted-foreground" fill="currentColor" aria-hidden="true" />
          <h2 className="text-xl font-bold">Streaming</h2>
          <span className="text-sm text-muted-foreground">Optional — for streaming availability</span>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="streaming_region"
              className="text-base font-bold"
            >
              Region
            </label>
            <select
              id="streaming_region"
              value={values.streaming_region ?? 'US'}
              onChange={(e) => set('streaming_region', e.target.value)}
              className="h-11 w-full max-w-72 rounded-lg border-2 border-input bg-card px-3 text-base text-foreground"
            >
              <option value="AR">Argentina</option>
              <option value="AU">Australia</option>
              <option value="AT">Austria</option>
              <option value="BE">Belgium</option>
              <option value="BR">Brazil</option>
              <option value="CA">Canada</option>
              <option value="CL">Chile</option>
              <option value="CO">Colombia</option>
              <option value="DK">Denmark</option>
              <option value="FI">Finland</option>
              <option value="FR">France</option>
              <option value="DE">Germany</option>
              <option value="IN">India</option>
              <option value="IE">Ireland</option>
              <option value="IT">Italy</option>
              <option value="JP">Japan</option>
              <option value="KR">South Korea</option>
              <option value="MX">Mexico</option>
              <option value="NL">Netherlands</option>
              <option value="NZ">New Zealand</option>
              <option value="NO">Norway</option>
              <option value="PL">Poland</option>
              <option value="PT">Portugal</option>
              <option value="ZA">South Africa</option>
              <option value="ES">Spain</option>
              <option value="SE">Sweden</option>
              <option value="CH">Switzerland</option>
              <option value="GB">United Kingdom</option>
              <option value="US">United States</option>
            </select>
            <p className="text-sm text-muted-foreground">
              Determines which streaming services are shown.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-base font-bold">
              Your Streaming Services
            </span>
            {loadingProviders ? (
              <p className="text-sm text-muted-foreground">Loading providers…</p>
            ) : providers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No providers found. Check your TMDB API key and region above.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {providers.map((p) => {
                  const selected = getSelectedProviderIds().includes(p.providerId)
                  return (
                    <button
                      key={p.providerId}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleProvider(p.providerId)}
                      className={`flex items-center min-h-11 gap-2 rounded-lg border-2 px-3 text-sm font-bold transition-colors ${
                        selected
                          ? 'border-transparent bg-primary text-primary-foreground'
                          : 'border-input bg-transparent text-foreground hover:bg-accent hover:text-foreground'
                      }`}
                    >
                      {/* biome-ignore lint/performance/noImgElement: small fixed-size icon with onError fallback */}
                      <img
                        src={`/streaming-logos/${p.providerId}.png`}
                        alt=""
                        width={16}
                        height={16}
                        className="rounded-sm object-contain"
                        onError={(e) => {
                          ;(e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                      {p.providerName}
                    </button>
                  )
                })}
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              Select the services you subscribe to. Movies available on these services will show Watch buttons.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <p role="status" className={`text-base ${result === 'failed' ? 'font-medium text-destructive' : 'text-muted-foreground'}`}>
          {result === 'saved' ? 'Saved.' : result === 'failed' ? "Your settings weren't saved. Try again." : 'Changes take effect as soon as you save.'}
        </p>
        <Button
          type="submit"
          disabled={saving}
        >
          {saving ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
