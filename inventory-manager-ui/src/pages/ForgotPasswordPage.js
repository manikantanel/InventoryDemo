import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [resetToken, setResetToken] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setResetToken(null);
    try {
      const res = await fetch('http://localhost:8080/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json().catch(() => ({}));
      setMessage('If the email exists, a reset link was sent.');
      if (data.resetToken) setResetToken(data.resetToken);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96 space-y-4">
        <h1 className="text-xl font-semibold">Forgot password</h1>
        <div>
          <label className="block text-sm">Email</label>
          <input type="email" className="mt-1 w-full border rounded px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        {message && <div className="text-sm text-gray-700 bg-gray-100 px-3 py-2 rounded">{message}</div>}
        {resetToken && (
          <div className="text-sm bg-yellow-50 border border-yellow-300 text-yellow-800 px-3 py-2 rounded">
            Demo reset token: <code className="break-all">{resetToken}</code>
            <div>
              Use it on the <Link to={`/reset?token=${resetToken}`} className="text-blue-600">Reset Password</Link> page.
            </div>
          </div>
        )}
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50">{loading ? 'Sending…' : 'Send reset link'}</button>
        <div className="text-sm text-gray-600">Remembered your password? <Link to="/login" className="text-blue-600">Back to login</Link></div>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;

