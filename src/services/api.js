const API_BASE_URL = import.meta.env.VITE_API_URL || ''

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) return null
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) throw new Error(`API request failed: ${response.status}`)
  return response.json()
}

export const paymentService = {
  async submitPayment(payload) {
    return apiRequest('/payments', { method: 'POST', body: JSON.stringify(payload) })
  },
}
