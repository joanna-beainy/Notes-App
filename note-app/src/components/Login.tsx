import { useState } from 'react';
import { useNoteStore } from '../Store/Store';

interface LoginProps {
  onSwitchToRegister: () => void;
}

export default function Login({ onSwitchToRegister }: LoginProps) {
  const { loginUser } = useNoteStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

 async function handleLogin(e: React.FormEvent){
  e.preventDefault();
  if(!email || !password){
    console.log("Email and password are required")
    return;
  }
  try{
    await loginUser(email, password);
    setEmail("")
    setPassword("")
  } catch (error){
    console.log("Login Error", error)
  }
 }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-white shadow-md w-[340px] px-8 py-8">
        <h1 className="text-xl font-bold text-center text-gray-900 mb-6">Login</h1>

        <div className="mb-4">
          <label className="block text-sm text-gray-800 mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:border-gray-400"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm text-gray-800 mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:border-gray-400"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2.5 rounded-md transition"
        >
          Login
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          Don't have an account?{' '}
          <button onClick={onSwitchToRegister} className="text-blue-500 hover:underline">
            Register
          </button>
        </p>
      </div>
    </div>
  );
}