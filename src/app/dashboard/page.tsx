'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

const BRANDS = ['Samsung', 'Tecno', 'Infinix', 'Xiaomi', 'Oppo', 'Vivo', 'Huawei', 'Others']

export default function DashboardPage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(true)

  const [services, setServices] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])

  const [serviceId, setServiceId] = useState('')
  const [phoneBrand, setPhoneBrand] = useState('Samsung')
  const [phoneModel, setPhoneModel] = useState('')
  const [imei, setImei] = useState('')
  const [issueDescription, setIssueDescription] = useState('')
  const [ownershipConfirmed, setOwnershipConfirmed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState('')

  const [payOrderId, setPayOrderId] = useState<string | null>(null)
  const [paymentRef, setPaymentRef] = useState('')
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUserId(user.id)
      setUserEmail(user.email || '')
      setFullName(user.user_metadata?.full_name || 'Customer')

      const { data: srv } = await supabase.from('services').select('*').eq('active', true).order('price')
      if (srv && srv.length > 0) {
        setServices(srv)
        setServiceId(srv[0].id)
      }
      await loadOrders(user.id)
      setLoading(false)
    }
    init()
  }, [router])

  async function loadOrders(uid: string) {
    const { data } = await supabase
      .from('orders')
      .select('*, services(service_name, price), payments(id, status, payment_reference, amount)')
      .eq('user_id', uid)
      .order('created_at', { ascending: false })
    if (data) setOrders(data)
  }

  async function handleCreateOrder(e: React.FormEvent) {
    e.preventDefault()
    if (!ownershipConfirmed) return setMsg('Please confirm device ownership.')
    setSubmitting(true)
    setMsg('')

    const { error } = await supabase.from('orders').insert({
      user_id: userId,
      service_id: serviceId,
      phone_brand: phoneBrand,
      phone_model: phoneModel,
      imei: imei.trim(),
      issue_description: issueDescription,
      ownership_confirmed: ownershipConfirmed,
       status: 'awaiting_payment'
    })

    setSubmitting(false)
    if (error) {
      setMsg('Error: ' + error.message)
    } else {
      setMsg('Order submitted! Transfer payment and upload your receipt below.')
      setPhoneModel('')
      setImei('')
      setIssueDescription('')
      setOwnershipConfirmed(false)
      await loadOrders(userId)
    }
  }

  async function handleUploadPayment(e: React.FormEvent, order: any) {
    e.preventDefault()
    if (!receiptFile) return alert('Select a receipt image or PDF.')
    setUploading(true)

    const ext = receiptFile.name.split('.').pop()
    const path = `${userId}/${order.id}-${Date.now()}.${ext}`
    const { error: upErr } = await supabase.storage.from('payment-receipts').upload(path, receiptFile)

    if (upErr) {
      alert('Upload failed: ' + upErr.message)
      return setUploading(false)
    }

    const { error: payErr } = await supabase.from('payments').insert({
      order_id: order.id,
      user_id: userId,
      amount: order.services?.price || 0,
      payment_reference: paymentRef,
      receipt_path: path,
      status: 'pending',
    })

    if (!payErr) {
      await supabase.from('orders').update({ status: 'recieved' }).eq('id', order.id)
    }

    setUploading(false)
    setPayOrderId(null)
    setPaymentRef('')
    setReceiptFile(null)
    await loadOrders(userId)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) return <main className="flex min-h-screen items-center justify-center bg-[#090909] text-yellow-400">Loading...</main>

  return (
    <main className="min-h-screen bg-[#090909] p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-yellow-700/30 pb-5">
          <div>
            <Link href="/" className="text-xl font-black text-yellow-400">BULTAUN <span className="text-white">UNLOCKPHONE SERVICES</span></Link>
            <p className="text-sm text-gray-400">Welcome back, {fullName} ({userEmail})</p>
          </div>
          <div className="flex gap-3">
                        {userEmail === 'nakikusgwaso43@gmail.com' && (
              <Link href="/admin" className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-bold text-black hover:bg-yellow-400">
                Admin Panel
              </Link>
            )}

            <Link href="/" className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300">Home</Link>
            <button onClick={handleLogout} className="rounded-lg border border-yellow-500 px-4 py-2 text-sm font-semibold text-yellow-400">Log Out</button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-yellow-600/30 bg-[#111111] p-6">
            <h2 className="text-xl font-black text-yellow-400">SUBMIT ANDROID UNLOCK ORDER</h2>
            {msg && <p className="mt-3 rounded border border-yellow-500/50 bg-yellow-950/30 p-3 text-sm text-yellow-200">{msg}</p>}

            <form onSubmit={handleCreateOrder} className="mt-4 space-y-4">
              <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="w-full rounded-lg border border-gray-700 bg-[#090909] p-2.5 text-white">
                {services.map((s) => <option key={s.id} value={s.id}>{s.service_name} — K{s.price}</option>)}
              </select>

              <div className="grid grid-cols-2 gap-3">
                <select value={phoneBrand} onChange={(e) => setPhoneBrand(e.target.value)} className="rounded-lg border border-gray-700 bg-[#090909] p-2.5 text-white">
                  {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <input type="text" required value={phoneModel} onChange={(e) => setPhoneModel(e.target.value)} placeholder="Model (e.g. Galaxy A54)" className="rounded-lg border border-gray-700 bg-[#090909] p-2.5 text-white" />
              </div>

              <input type="text" required value={imei} onChange={(e) => setImei(e.target.value)} placeholder="15-digit IMEI (*#06#)" className="w-full rounded-lg border border-gray-700 bg-[#090909] p-2.5 text-white" />
              <textarea rows={2} value={issueDescription} onChange={(e) => setIssueDescription(e.target.value)} placeholder="Issue / Network details" className="w-full rounded-lg border border-gray-700 bg-[#090909] p-2.5 text-white" />

              <label className="flex items-start gap-2 text-xs text-gray-300">
                <input type="checkbox" checked={ownershipConfirmed} onChange={(e) => setOwnershipConfirmed(e.target.checked)} className="mt-0.5 accent-yellow-400" />
                <span>I confirm I am the authorised owner of this Android device.</span>
              </label>

              <button type="submit" disabled={submitting} className="w-full rounded-lg bg-yellow-500 py-3 font-bold text-black hover:bg-yellow-400">
                {submitting ? 'Submitting...' : 'Submit Unlock Order'}
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-gray-800 bg-[#111111] p-6">
            <h2 className="text-xl font-black text-yellow-400">HOW TO PAY (PNG BANK TRANSFER)</h2>
            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-xl border border-yellow-600/30 bg-[#090909] p-4">
                <p className="font-bold text-yellow-400">Bank South Pacific (BSP)</p>
                <p>Account Name: <span className="text-white font-semibold">Nakikus Gwaso</span></p>
                <p>Account Number: <span className="font-mono text-yellow-300 font-bold">7013252981</span></p>
                <p>Branch: Bulolo Branch | BSB: 088300</p>
              </div>
              <div className="rounded-xl border border-yellow-600/30 bg-[#090909] p-4">
                <p className="font-bold text-yellow-400">Kina Bank</p>
                <p>Account Name: <span className="text-white font-semibold">Nakikus Gwaso</span></p>
                <p>Account Number: <span className="font-mono text-yellow-300 font-bold">39326519</span></p>
                <p>Branch: Lae Market Branch | BSB: 023028</p>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-gray-800 bg-[#111111] p-6">
          <h2 className="text-xl font-black text-yellow-400">YOUR UNLOCK ORDERS</h2>
          <div className="mt-4 space-y-4">
            {orders.length === 0 && <p className="text-sm text-gray-400">No orders submitted yet.</p>}
            {orders.map((order) => (
              <div key={order.id} className="rounded-xl border border-gray-800 bg-[#090909] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold">{order.phone_brand} {order.phone_model} — <span className="text-yellow-400">{order.services?.service_name} (K{order.services?.price})</span></p>
                    <p className="text-xs text-gray-400">IMEI: {order.imei}</p>
                  </div>
                  <span className="rounded-full border border-yellow-500/40 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">{order.status}</span>
                </div>

                {(!order.payments || order.payments.length === 0) ? (
                  <div className="mt-3">
                    {payOrderId === order.id ? (
                      <form onSubmit={(e) => handleUploadPayment(e, order)} className="space-y-2 rounded-lg border border-yellow-500/30 bg-[#111111] p-3">
                        <input type="text" required value={paymentRef} onChange={(e) => setPaymentRef(e.target.value)} placeholder="Transfer Reference Number" className="w-full rounded border border-gray-700 bg-black p-2 text-sm text-white" />
                        <input type="file" accept="image/jpeg,image/png,application/pdf" required onChange={(e) => setReceiptFile(e.target.files?.[0] || null)} className="block w-full text-xs text-gray-300" />
                        <div className="flex gap-2">
                          <button type="submit" disabled={uploading} className="rounded bg-yellow-500 px-4 py-1.5 text-xs font-bold text-black">{uploading ? 'Uploading...' : 'Submit Receipt'}</button>
                          <button type="button" onClick={() => setPayOrderId(null)} className="rounded border border-gray-700 px-4 py-1.5 text-xs text-gray-300">Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <button onClick={() => setPayOrderId(order.id)} className="rounded-lg bg-yellow-500 px-4 py-2 text-xs font-bold text-black">Upload Payment Receipt</button>
                    )}
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-green-400">✓ Receipt submitted (Ref: {order.payments[0].payment_reference})</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
