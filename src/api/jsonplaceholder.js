const BASE_URL = 'https://jsonplaceholder.typicode.com'
const TIMEOUT_MS = 5000

function fetchWithTimeout(url, options) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)
  return fetch(url, { ...options, signal: controller.signal })
    .finally(() => clearTimeout(timeoutId))
}

export async function fetchUsers() {
  const response = await fetchWithTimeout(`${BASE_URL}/users`)
  if (!response.ok) {
    throw new Error(`Не удалось загрузить пользователей (статус ${response.status})`)
  }
  return response.json()
}

export async function fetchUserPosts(userId) {
  const response = await fetchWithTimeout(`${BASE_URL}/users/${userId}/posts`)
  if (!response.ok) {
    throw new Error(`Не удалось загрузить посты (статус ${response.status})`)
  }
  return response.json()
}

export async function createUser(userData) {
  const response = await fetchWithTimeout(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  })
  if (!response.ok) {
    throw new Error(`Не удалось создать пользователя (статус ${response.status})`)
  }
  return response.json()
}