import { env } from '@/lib/env'

export class ApiError extends Error {
  readonly status: number
  readonly data: unknown

  constructor(status: number, data: unknown) {
    super(`API request failed with status ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

const CSRF_COOKIE = 'XSRF-TOKEN'
const UNSAFE_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE']

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

async function refreshCsrfCookie(): Promise<void> {
  await fetch('/sanctum/csrf-cookie', { credentials: 'same-origin' })
}

export async function api<T>(path: string, init: RequestInit = {}, isRetry = false): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase()
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  if (typeof init.body === 'string') headers.set('Content-Type', 'application/json')

  if (UNSAFE_METHODS.includes(method)) {
    if (!readCookie(CSRF_COOKIE)) await refreshCsrfCookie()
    const token = readCookie(CSRF_COOKIE)
    if (token) headers.set('X-XSRF-TOKEN', token)
  }

  const response = await fetch(`${env.apiUrl}${path}`, {
    ...init,
    method,
    headers,
    credentials: 'same-origin',
  })

  // Session (and its CSRF token) expired: get a fresh token and retry once
  if (response.status === 419 && !isRetry) {
    await refreshCsrfCookie()
    return api<T>(path, init, true)
  }

  const data: unknown = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, data)
  return data as T
}