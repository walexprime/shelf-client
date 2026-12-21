export function getErrorMessage(error) {
  if (error.code === 'ECONNABORTED') return 'The request timed out.'
  if (error.response){
    const message= error.response.data?.error
    if (message) return message
    return `The server responded with an error (${error.response.status}).`
  }
  if (error.request) return 'could not reach the server. check your connection.'
  return error.message || 'something is wrong'
}