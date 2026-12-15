import api from "./api";


export async function loginUser(formData) {
  const response = await api.post('/auth/login', formData)
  return response.data
}

export async function requestRegistrationOTP(formData) {
  const response = await api.post('/auth/register', formData)
  return response.data
}

export async function verifyRegistrationOTP(data) {
  const response = await api.post('/auth/verify-registration-otp', data)
  return response.data
}

export async function resendRegistrationOTP(data) {
  const response = await api.post('/auth/resend-registration-otp', data)
  return response.data
}

export async function getAllCustomers(params = {}) {
  const response = await api.get('/auth/admin/customers', {
    params
  })

  return response.data
}

export async function getCustomerDetails(id) {
  const response = await api.get(`/auth/admin/customers/${id}`)
  return response.data
}
export async function updateCustomerStatus(id, isActive) {
  const response = await api.patch(
    `/auth/admin/customers/${id}/status`,
    { isActive }
  )

  return response.data
}
