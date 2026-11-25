"use client";

import { useState } from "react";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", { email, password });
    // Add your login logic here
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm bg-white p-6 rounded-md shadow-sm border border-neutral-200 space-y-4"
    >
      <h2 className="text-xl font-semibold text-neutral-800 mb-2">Login</h2>

      <div className="space-y-1">
        <label className="block text-xs font-medium text-neutral-600">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
          className="w-full border border-neutral-300 text-sm px-2 text-neutral-800 py-1.5 rounded-sm focus:outline-none focus:border-neutral-500"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-medium text-neutral-600">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
          className="w-full border border-neutral-300 text-sm px-2 text-neutral-800 py-1.5 rounded-sm focus:outline-none focus:border-neutral-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-neutral-900 text-white text-sm font-medium py-2 rounded-sm hover:bg-neutral-800 transition-colors"
      >
        Sign In
      </button>
    </form>
  );
};

export default LoginForm;
