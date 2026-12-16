'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone: phone,
        },
      },
    })

    setLoading(false)

    if (signUpError) {
      setError(signUpError.message)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
      <div className="w-full max-w-md rounded-xl border border-yellow-500/30 bg-zinc-950 p-8 shadow-lg">
        <h1 className="text-center text-2xl font-bold text-yellow-400">
          Create Customer Account
        </h1>
        <p className="mt-2 text-center text-sm text-zinc-400">
          Bultaun UnlockPhone Services
        </p>

        {error && (
          <div className="mt-4 rounded border border-red-500 bg-red-950/50 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-zinc-300">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. John Kila"
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-black px-4 py-2.5 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-300">
              WhatsApp / Mobile Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +675 7XXX XXXX"
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-black px-4 py-2.5 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-300">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-black px-4 py-2.5 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-300">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-black px-4 py-2.5 text-white focus:border-yellow-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-yellow-400 py-3 font-bold text-black transition hover:bg-yellow-300 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-yellow-400 hover:underline">
            Log in here
          </Link>
        </p>
      </div>
    </main>
  )
}
