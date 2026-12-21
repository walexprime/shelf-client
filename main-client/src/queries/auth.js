import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getMe, login, logout, register } from '../api/authApi'

const ME_KEY = ['me']

export function useMe() {
  return useQuery({
    queryKey: ME_KEY,
    queryFn: ({ signal }) => getMe(signal),
    staleTime: Infinity, // the session only changes when WE change it (or a 401 tells us)
  })
}

// Swap the current user and discard everything else that was cached for the old one
function setSession(queryClient, user) {
  queryClient.removeQueries({ predicate: query => query.queryKey[0] !== 'me' })
  queryClient.setQueryData(ME_KEY, user)
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ email, password }) => login(email, password),
    onSuccess: user => setSession(queryClient, user),
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  return useMutation({
    // Registering doesn't log you in, so we do both steps
    mutationFn: async fields => {
      await register(fields)
      return login(fields.email, fields.password)
    },
    onSuccess: user => setSession(queryClient, user),
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logout,
    // onSettled: clear the client side even if the request failed
    onSettled: () => setSession(queryClient, null),
  })
}