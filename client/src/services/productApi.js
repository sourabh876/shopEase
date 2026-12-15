import api from './api'

export async function getProducts(params = {}) {
  const response = await api.get('/products', { params })

  return response.data.products.map(product => ({
    ...product,
    id: product._id
  }))
}

export async function getProductById(id) {
  const response = await api.get(`/products/${id}`)

  return {
    ...response.data.product,
    id: response.data.product._id
  }
}


// ADMIN: CREATE PRODUCT
export async function createProduct(productData) {
  const response = await api.post('/products', productData)
  return response.data.product
}

// ADMIN: UPDATE PRODUCT
export async function updateProduct(id, productData) {
  const response = await api.patch(`/products/${id}`, productData)
  return response.data.product
}

// ADMIN: DELETE (DEACTIVATE) PRODUCT
export async function deleteProduct(id) {
  const response = await api.delete(`/products/${id}`)
  return response.data
}