import axios from "axios";
import { queryClient } from "../queryClient";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000',
    timeout: 30_000, // was 50000: allows for a cold statrt on frre hosting
    withCredentials: true, 
})

api.interceptors.response.use(
    response => response,
    error => {
        const url = error.config?.url ?? ''
        if(error.response?.status === 401 && ! url.startsWith('/auth')){
            queryClient.setQueryData(['me'], null)
        }

        return Promise.reject(error)
    }
)