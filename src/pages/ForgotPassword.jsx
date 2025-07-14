import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    // Simulate sending reset email
    setTimeout(() => {
      setSubmitted(false);
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-700">Forgot Password</h1>
        <p className="mb-6 text-gray-600 text-center text-sm">Enter your email address and we'll send you a link to reset your password.</p>
        <div className="mb-6">
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <Button type="submit" className="w-full" variant="primary" disabled={submitted}>
          {submitted ? 'Sending...' : 'Send Reset Link'}
        </Button>
        <div className="mt-4 text-center text-sm">
          <span className="text-blue-600 hover:underline cursor-pointer" onClick={() => navigate('/login')}>
            Back to Sign In
          </span>
        </div>
      </form>
    </div>
  );
}; 