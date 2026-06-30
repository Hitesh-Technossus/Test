const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'
const REQUEST_TIMEOUT_MS = 2000

async function fetchWithTimeout(url: string, options?: RequestInit): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/health`)
    if (!res.ok) return false
    const data = await res.json()
    return data?.status === 'ok'
  } catch {
    return false
  }
}

export interface ValidateTitleResult {
  valid: boolean
  errors: string[]
}

const MAX_TITLE_LENGTH = 200

function clientSideValidate(title: string): ValidateTitleResult {
  const trimmed = title.trim()
  const errors: string[] = []
  if (!trimmed) {
    errors.push('Title cannot be empty.')
  }
  if (trimmed.length > MAX_TITLE_LENGTH) {
    errors.push(`Title must be at most ${MAX_TITLE_LENGTH} characters.`)
  }
  return { valid: errors.length === 0, errors }
}

export async function validateTitle(title: string): Promise<ValidateTitleResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/tasks/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    if (!res.ok) {
      return clientSideValidate(title)
    }
    const data = await res.json()
    if (typeof data?.valid !== 'boolean') {
      return clientSideValidate(title)
    }
    return { valid: data.valid, errors: Array.isArray(data.errors) ? data.errors : [] }
  } catch {
    return clientSideValidate(title)
  }
}
