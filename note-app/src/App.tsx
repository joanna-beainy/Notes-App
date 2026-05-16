import NotesList from './components/NotesList'
import AddNoteForm from './components/AddNoteForm'
import Login from './components/Login'
import Register from './components/Register'
import History from './components/History'
import { useNoteStore } from './Store/Store'
import { useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'

function App() {
  const { token, user, logout } = useNoteStore()

  const [isLogin, setIsLogin] = useState(true)

  if (!token) {
    return isLogin ? (
      <Login onSwitchToRegister={() => setIsLogin(false)} />
    ) : (
      <Register onSwitchToLogin={() => setIsLogin(true)} />
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-amber-50">
      <div className="bg-blue-50 border-b border-sky-100 px-6 py-4">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-sky-800">Notes App</h1>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <span className="text-sm text-slate-600">
              Welcome, <span className="font-semibold text-slate-700">{user?.name}</span>
            </span>

            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link to="/" className="rounded-full px-3 py-1.5 text-sky-700 hover:bg-white hover:text-sky-800">
                Notes
              </Link>
              <Link to="/history" className="rounded-full px-3 py-1.5 text-sky-700 hover:bg-white hover:text-sky-800">
                History
              </Link>
            </nav>

            <button
              onClick={logout}
              className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div>
        <Routes>
          <Route
            path="/"
            element={
              <div className="min-h-screen bg-blue-50 flex items-center justify-center p-8">
                <div className="w-full max-w-5xl">
                  <div className="mb-8">
                    <h1 className="text-4xl font-bold text-sky-800 tracking-tight">My Notes</h1>
                  </div>
                  <div className="flex bg-white rounded-2xl shadow-xl overflow-hidden min-h-[560px]">
                    <NotesList />
                    <AddNoteForm />
                  </div>
                </div>
              </div>
            }
          />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
