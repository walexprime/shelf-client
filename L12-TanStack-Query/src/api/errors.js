export function getErrorMessage(error) {
  if (error.code === 'ECONNABORTED') return 'The request timed out.'
  if (error.response)
    return `The server responded with an error (${error.response.status}).`
  if (error.request) return 'could not reach the server. check your connection.'
  return error.message || 'something is wrong'
}