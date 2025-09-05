import React from 'react';

const Login = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 mb-8 pb-4">Login</h1>
    <form className="flex flex-col gap-4 w-full max-w-xs mx-auto">
      <input type="email" placeholder="Email" className="border p-2 rounded" />
      <input type="password" placeholder="Password" className="border p-2 rounded" />
      <button type="submit" className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white px-4 py-2 rounded hover:opacity-90">Login</button>
    </form>
  </div>
);

export default Login;
