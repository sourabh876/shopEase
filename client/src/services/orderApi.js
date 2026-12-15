import api from './api'

// Place a new order
export async function createOrder(orderData) {
  const response = await api.post('/orders', orderData)
  return response.data.order
}

// Get logged-in customer's orders
export async function getMyOrders() {
  const response = await api.get('/orders/my-orders')
  return response.data.orders
}

// Get one order by ID
export async function getOrderById(id) {
  const response = await api.get(`/orders/${id}`)
  return response.data.order
}

export async function downloadInvoice(id) {
  const response = await api.get(`/orders/${id}/invoice`, {
    responseType: 'blob'
  })

  const blob = new Blob([response.data], {
    type: 'application/pdf'
  })

  const url = window.URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = `invoice-${id}.pdf`

  document.body.appendChild(link)
  link.click()

  link.remove()

  window.URL.revokeObjectURL(url)
}

export async function getAllOrders(params = {}) {
  const response = await api.get('/orders/admin/all', {
    params
  })

  return response.data
}

export async function updateOrderStatus(id, status) {
  const response = await api.patch(
    `/orders/admin/${id}/status`,
    { status }
  )

  return response.data
}

export async function getAdminDashboardStats() {
  const response = await api.get('/orders/admin/dashboard-stats')

  return response.data
}

export async function getMonthlySalesStats() {
  const response = await api.get('/orders/admin/monthly-sales')

  return response.data
}