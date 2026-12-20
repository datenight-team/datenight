// src/app/settings/page.tsx
import { prisma } from '@/lib/db'
import { ALL_DB_KEYS } from '@/lib/config'
import { Page } from '@/components/page'
import { SettingsForm } from '@/components/settings-form'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const rows = await prisma.setting.findMany()
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]))
  const initialValues = Object.fromEntries(ALL_DB_KEYS.map((k) => [k, map[k] ?? '']))

  return (
    <Page title="Settings">
      <div className="max-w-3xl">
        <SettingsForm initialValues={initialValues} />
      </div>
    </Page>
  )
}
