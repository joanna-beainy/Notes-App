import axios from "axios";

// create an api instance
const api = axios.create({
    baseURL: "http://localhost:3000"
})

//helper function it will generate the auth header.
const withAuth = ({token}: {token?: string|null}) => {
    return token ? {headers: {Authorization: `Bearer ${token}`}}: {}
}

export const authApi = {
    register: (payload: {name: string, email: string, password: string }) => api.post("/auth/register", payload),
    login: (payload: { email: string, password: string }) => api.post("/auth/login", payload)
}

export const notesApi = {
    listNotes: (token?: string | null) => api.get("/notes", withAuth({token})),
    createNote: (note:any, token?: string | null) => api.post("/notes", note, withAuth({token})),
    updateNote: (id: string, note: any, token?: string | null) => api.put(`/notes/${id}`, note, withAuth({token})),
    deleteNote: (id: string, token?: string | null)  => api.delete(`/notes/${id}`, withAuth({token}))
}

export const historyApi = {
    listHistory: (token?: string | null) => api.get("/history", withAuth({token}))

}