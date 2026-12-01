const apiUrl = import.meta.env.VITE_API_URL

if (!apiUrl) {
  throw new Error(
    'VITE_API_URL is not set. Copy frontend/.env.example to frontend/.env and restart the dev server.',
  )
}

export const env = {
  apiUrl,
} as const