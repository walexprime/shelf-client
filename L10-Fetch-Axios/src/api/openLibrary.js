import axios from 'axios' 

const BASE_URL = 'https://openlibrary.org'
const FIELDS = 
'key,title,author_name,first_publish_year,number_of_pages_median,cover_i,subject'

// Trun a messy API doc into the shape our app uses.
//Isolating this means the rest of  the app never toches raw API data.
function toBook(doc) {
    return {
        key: doc.key,
        title: doc.title,
        author: doc.author_name?.[0] ?? 'unknown author',
        year: doc.first_publish_year ?? null,
        pages: doc.number_of_pages_median ?? null,
        coverUrl: doc.cover_i
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-m.jpg`
             : null,
    }
}

// ----- version 1; fecth ---
export async function searchBooksFetch(query, signal) {
    const params = new URLSearchParams({q: query, limit: 12, fields: FIELDS})

    const res = await fetch(`${BASE_URL}/search.json?${params}`, {signal})

    //fecth dose not throw error on 404/500, sp we check ourselves
    if(!res.ok) {
        throw new Error(`Requesr failed with the status ${res.status}`)
    }

    const data = await res.json()
    return data.docs.map(toBook)
}



// ----- version 2: axios  -----

const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000, // give up after 10 seconds
})


export async function searchBooks(query, signal) {
    const response = await api.get('/search.json', {
        params: {q: query, limit: 12, fields: FIELDS},
        signal
    })
    // axios alrealdy parsed the JSON and put it on respond.data
    return response.data.docs.map(toBook)
}


// ----- shared helpers ----

// True when we canclled the request (not a real failure)
export function isCancel(error) {
    return axios.isCancel(error) || error.name === 'AbortError'
}

export function getErrorMessage(error) {
    if (error.code === 'ECONNABORTED') return 'the request timed out.'
    if (error.response) return `The server responded with an error (${error.response.status}).`
    if (error.request) return 'could not reach the server. check your connection.'
    return error.message || 'something went wrong.'
}