import 'server-only'
import { cache } from 'react'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { readFileSync } from 'fs'
import { join } from 'path'

const getClient = cache(() => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set')
  }
  return postgres(process.env.DATABASE_URL, {
    prepare: false,
    max: 1,
    idle_timeout: 20,
  })
})

function getDb() {
  return drizzle(getClient())
}

// Run the initial migration once per process startup
let migrated = false
async function ensureMigrated() {
  if (migrated) return
  migrated = true
  try {
    const sql = readFileSync(
      join(process.cwd(), 'db/migrations/0000_initial.sql'),
      'utf8'
    )
    const client = getClient()
    await client.unsafe(sql)
  } catch (e) {
    // Non-fatal: table may already exist
    console.warn('Migration note:', (e as Error).message)
  }
}

// Lazy proxy: establishes DB connection at runtime, not at build time
export const db = new Proxy({} as ReturnType<typeof getDb>, {
  get(_target, prop: string | symbol) {
    // Fire-and-forget migration on first access
    ensureMigrated().catch(console.error)
    return (getDb() as unknown as Record<string | symbol, unknown>)[prop]
  },
})
