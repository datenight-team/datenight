// src/app/setup/page.tsx
import { prisma } from '@/lib/db'
import { ALL_DB_KEYS } from '@/lib/config'
import { Page } from '@/components/page'
import { SettingsForm } from '@/components/settings-form'

export const dynamic = 'force-dynamic'

export default async function SetupPage() {
  const rows = await prisma.setting.findMany()
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]))
  const initialValues = Object.fromEntries(ALL_DB_KEYS.map((k) => [k, map[k] ?? '']))

  return (
    <Page title="Welcome to Date Night">
      <div className="max-w-3xl">
      <p className="mb-6 max-w-prose text-lg">
        Let&apos;s get you set up. Fill in the services you use. Everything is optional except the TMDB API key, which is needed to add movies.
      </p>
      <SettingsForm
        initialValues={initialValues}
        redirectTo="/tonight"
        submitLabel="Save & Get Started"
      />
      </div>
    </Page>
  )
}
