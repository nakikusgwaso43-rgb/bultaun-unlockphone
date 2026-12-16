'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabase'

const brands = ['Samsung', 'Tecno', 'Infinix', 'Xiaomi', 'Oppo', 'Vivo', 'Huawei', 'Others']

function isValidIMEI(imei: string) {
  const digits = imei.replace(/\D/g, '')
  if (digits.length !== 15) return false
  let sum = 0
  for (let i = 0; i < 15; i++) {
    let d = parseInt(digits[i], 10)
    if (i % 2 === 1) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return sum % 10 === 0
}

export default function Home() {
  const [services, setServices] = useState<any[]>([])
  const [loadingServices, setLoadingServices] = useState(true)
  const [imeiInput, setImeiInput] = useState('')
  const [imeiStatus, setImeiStatus] = useState<'idle' | 'valid' | 'invalid'>('idle')

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .eq('active', true)
      .order('price', { ascending: true })
      .then(({ data }) => {
        if (data) setServices(data)
        setLoadingServices(false)
      })
  }, [])

  function handleCheckImei(e: React.FormEvent) {
    e.preventDefault()
    setImeiStatus(isValidIMEI(imeiInput) ? 'valid' : 'invalid')
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-yellow-700/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-xl font-black tracking-wider text-yellow-400">
            BULTAUN
            <span className="block text-xs tracking-[0.25em] text-white">
              UNLOCKPHONE SERVICES
            </span>
          </Link>

          <nav className="hidden gap-7 text-sm text-gray-300 md:flex">
            <Link href="#services" className="hover:text-yellow-400">Services &amp; Prices</Link>
            <Link href="#imei-check" className="hover:text-yellow-400">IMEI Check</Link>
            <Link href="#brands" className="hover:text-yellow-400">Brands</Link>
            <Link href="#contact" className="hover:text-yellow-400">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-full border border-yellow-500 px-5 py-2 text-sm font-semibold text-yellow-400 hover:bg-yellow-500/10">
              Login
            </Link>
            <Link href="/register" className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-bold text-black hover:bg-yellow-400">
              Register
            </Link>
            <Link href="/dashboard" className="rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:border-yellow-400 hover:text-yellow-400">
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-bold tracking-[0.3em] text-yellow-400">
            ANDROID UNLOCKING SERVICES — PNG
          </p>
          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            UNLOCK MORE.
            <span className="block text-yellow-400">DO MORE.</span>
          </h1>
          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            Official Android phone unlocking, Google FRP recovery, and software support across Lae, Bulolo, and all of Papua New Guinea.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/dashboard" className="rounded-lg bg-yellow-500 px-7 py-4 font-bold text-black hover:bg-yellow-400">
              Submit Unlock Order
            </Link>
            <a href="https://wa.me" target="_blank" rel="noreferrer" className="rounded-lg border border-gray-600 px-7 py-4 font-bold hover:border-yellow-400">
              WhatsApp Us
            </a>
          </div>
        </div>

        <div id="imei-check" className="rounded-3xl border border-yellow-600/30 bg-gradient-to-br from-[#29200D] to-[#111111] p-8 shadow-2xl">
          <p className="text-xs font-bold tracking-widest text-yellow-400">FREE DEVICE CHECK</p>
          <h2 className="mt-2 text-2xl font-black text-white">VERIFY YOUR 15-DIGIT IMEI</h2>
          <p className="mt-2 text-sm text-gray-400">
            Dial <span className="font-mono font-bold text-yellow-400">*#06#</span> on your Android phone to view your IMEI before placing an order.
          </p>

          <form onSubmit={handleCheckImei} className="mt-5 space-y-3">
            <input
              type="text"
              maxLength={15}
              value={imeiInput}
              onChange={(e) => {
                setImeiInput(e.target.value)
                setImeiStatus('idle')
              }}
              placeholder="Enter 15-digit IMEI number"
              className="w-full rounded-lg border border-gray-700 bg-[#090909] px-4 py-3 font-mono text-white focus:border-yellow-400 focus:outline-none"
            />
            <button type="submit" className="w-full rounded-lg bg-yellow-500 py-3 font-bold text-black hover:bg-yellow-400">
              Verify IMEI Format
            </button>
          </form>

          {imeiStatus === 'valid' && (
            <div className="mt-4 rounded-lg border border-green-500/40 bg-green-950/30 p-3 text-sm text-green-300">
              ✓ Valid 15-digit IMEI! Ready to submit in your{' '}
              <Link href="/dashboard" className="font-bold underline">Customer Dashboard</Link>.
            </div>
          )}
          {imeiStatus === 'invalid' && (
            <div className="mt-4 rounded-lg border border-red-500/40 bg-red-950/30 p-3 text-sm text-red-300">
              ✕ Invalid IMEI. Make sure it is exactly 15 digits with no spaces or letters.
            </div>
          )}
        </div>
      </section>

      <section id="services" className="bg-[#111111] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold tracking-widest text-yellow-400">TRANSPARENT PGK PRICING</p>
            <h2 className="mt-3 text-4xl font-black">OUR SERVICES &amp; PRICES</h2>
          </div>

          {loadingServices ? (
            <p className="text-center text-sm text-gray-400">Loading live services...</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.id} className="flex flex-col justify-between rounded-2xl border border-gray-800 bg-[#191919] p-7 hover:border-yellow-500">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-yellow-400">{s.service_name}</h3>
                      <span className="rounded-full bg-yellow-500/10 px-3 py-1 font-mono text-sm font-bold text-yellow-400">
                        K{s.price}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-gray-400">{s.description}</p>
                  </div>
                  <Link href="/dashboard" className="mt-6 inline-block rounded-lg border border-yellow-500/50 py-2.5 text-center text-sm font-bold text-yellow-400 hover:bg-yellow-500 hover:text-black">
                    Order Now →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="brands" className="px-6 py-20 text-center">
        <p className="font-bold tracking-widest text-yellow-400">DEVICE COMPATIBILITY</p>
        <h2 className="mt-3 text-4xl font-black">SUPPORTED BRANDS</h2>
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4">
          {brands.map((brand) => (
            <span key={brand} className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-gray-300">
              {brand}
            </span>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-[#111111] px-6 py-20 text-center">
        <h2 className="text-3xl font-black">NEED <span className="text-yellow-400">ASSISTANCE?</span></h2>
        <p className="mt-4 text-gray-400">Contact Bultaun UnlockPhone Services for assistance.</p>
        <a href="https://wa.me" target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-lg bg-yellow-500 px-8 py-4 font-bold text-black">
          Chat With Us on WhatsApp
        </a>
        <p className="mt-6 text-sm text-gray-400">bultaununlockphone@gmail.com</p>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Bultaun UnlockPhone Services. All rights reserved.
        <p className="mt-2 text-yellow-500">UNLOCK ANDROID PHONES ONLY.</p>
      </footer>
    </main>
  )
}
