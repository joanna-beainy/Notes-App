import { useState } from 'react';
import { useNoteStore } from '../Store/Store';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export default function Register({ onSwitchToLogin }: RegisterProps) {
  const { registerUser } = useNoteStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    await registerUser(name, email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-white rounded-2xl shadow-md w-[340px] px-8 py-8">
        <h1 className="text-xl font-bold text-center text-gray-900 mb-6">Register</h1>

        <div className="mb-4">
          <label className="block text-sm text-gray-800 mb-1">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:border-gray-400"
          />
        </div>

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
            onKeyDown={(e) => e.key === 'Enter' && handleRegister()}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:border-gray-400"
          />
        </div>

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2.5 rounded-md transition"
        >
          Register
        </button>

        <p className="text-center text-xs text-gray-500 mt-4">
          Already have an account?{' '}
          <button onClick={onSwitchToLogin} className="text-blue-500 hover:underline">
            Login
          </button>
        </p>
      </div>
    </div>
  );
}