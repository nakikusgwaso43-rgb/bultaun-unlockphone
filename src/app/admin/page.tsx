'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function AdminPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')

      const { data: adminCheck } = await supabase.rpc('is_admin')
      if (!adminCheck) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      setIsAdmin(true)
      await loadAllOrders()
      setLoading(false)
    }
    init()
  }, [router])

  async function loadAllOrders() {
    const { data } = await supabase
      .from('orders')
            .select('*, services(service_name, price), profiles(full_name, phone), payments(id, amount, payment_reference, receipt_path, status)')


      .order('created_at', { ascending: false })
    if (data) setOrders(data)
  }

  async function updateStatus(orderId: string, newStatus: string) {
    await supabase.from('orders').update({ status: newStatus }).eq('id', orderId)
    await loadAllOrders()
  }

  async function viewReceipt(path: string) {
    const { data, error } = await supabase.storage.from('payment-receipts').createSignedUrl(path, 300)
    if (data?.signedUrl) {
      window.open(data.signedUrl, '_blank')
    } else {
      alert('Could not open receipt: ' + (error?.message || 'Unknown error'))
    }
  }

  if (loading) return <main className="flex min-h-screen items-center justify-center bg-[#090909] text-yellow-400">Checking admin access...</main>

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#090909] p-6 text-white">
        <h1 className="text-2xl font-bold text-red-400">Access Denied</h1>
        <p className="mt-2 text-sm text-gray-400">This account does not have admin privileges.</p>
        <Link href="/dashboard" className="mt-4 text-sm text-yellow-400 underline">Return to Dashboard</Link>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#090909] p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-yellow-700/30 pb-4">
          <h1 className="text-2xl font-black text-yellow-400">ADMIN PANEL — ALL UNLOCK ORDERS</h1>
          <div className="flex gap-3">
            <Link href="/dashboard" className="rounded-lg border border-gray-700 px-4 py-2 text-xs text-gray-300">Customer View</Link>
            <button onClick={loadAllOrders} className="rounded-lg border border-yellow-500 px-4 py-2 text-xs font-semibold text-yellow-400">Refresh</button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {orders.length === 0 && <p className="text-sm text-gray-400">No orders submitted yet.</p>}
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-gray-800 bg-[#111111] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-bold text-yellow-400">
                    {order.phone_brand} {order.phone_model} — {order.services?.service_name} (K{order.services?.price})
                  </p>
                  <p className="mt-1 text-sm text-gray-300">Customer: {order.profiles?.full_name || 'N/A'} | Phone: {order.profiles?.phone || 'N/A'}</p>
                  <p className="text-sm text-gray-300">IMEI: {order.imei}</p>
                  {order.issue_description && <p className="mt-1 text-xs text-gray-400">Notes: {order.issue_description}</p>}

                  {order.payments && order.payments.length > 0 && (
                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-xs text-green-400">Ref: {order.payments[0].payment_reference}</span>
                      <button onClick={() => viewReceipt(order.payments[0].receipt_path)} className="rounded border border-yellow-500 px-3 py-1 text-xs text-yellow-400 hover:bg-yellow-500 hover:text-black">
                        View Receipt
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-gray-400">Order Status</label>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="mt-1 rounded-lg border border-yellow-600/40 bg-[#090909] px-3 py-2 text-sm text-yellow-400"
                  >
                    <option value="awaiting_payment">Awaiting Payment</option>
                    <option value="received">Receipt Received</option>
                    <option value="payment_verified">Payment Verified</option>
                    <option value="processing">Processing Unlock</option>
                    <option value="completed">Completed / Unlocked</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
