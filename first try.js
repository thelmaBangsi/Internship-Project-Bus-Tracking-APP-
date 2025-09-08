import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Layout from '../components/Layout'

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  )
}

// ---------------------------
// FILE: components/Layout.tsx
import React from 'react'
import Navbar from './Navbar'

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-white border-r hidden lg:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-800">Kigali Smart Transport</h2>
        </div>
        <nav className="px-6">
          <ul className="space-y-3 text-gray-700">
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/">Home</a></li>
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/view-map">Live Map</a></li>
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/book-seat">Book a Seat</a></li>
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/schedules">Schedules</a></li>
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/recharge">Recharge Card</a></li>
            <li className="py-2 px-3 rounded hover:bg-gray-100"><a href="/my-bookings">My Bookings</a></li>
          </ul>
        </nav>
      </aside>

      <div className="flex-1 min-h-screen">
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}

export default Layout

// ---------------------------
// FILE: components/Navbar.tsx
import Link from 'next/link'
import React from 'react'

const Navbar: React.FC = () => {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-blue-800">Kigali Smart Transport</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login"><a className="px-4 py-2 rounded text-sm border">Sign in</a></Link>
          <Link href="/signup"><a className="px-4 py-2 rounded bg-blue-600 text-white text-sm">Sign up</a></Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar

// ---------------------------
// FILE: pages/index.tsx    (Hero / Home)
import React from 'react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto">
      <section className="flex flex-col lg:flex-row items-center gap-8 mt-8">
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-blue-800">Kigali Smart Transport</h2>
          <p className="mt-4 text-gray-600">Book, track, and ride smarter across Kigali. Check live bus arrival times, reserve a seat, recharge your travel card, and get real-time notifications.</p>

          <div className="mt-6 flex gap-4">
            <Link href="/book-seat"><a className="px-5 py-3 bg-blue-600 text-white rounded shadow">Book a Seat</a></Link>
            <Link href="/view-map"><a className="px-5 py-3 border rounded">View Map</a></Link>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card">
              <h4 className="font-semibold">Live Tracking</h4>
              <p className="text-sm text-gray-600 mt-2">See buses moving in real time and get ETA to your stop.</p>
            </div>
            <div className="card">
              <h4 className="font-semibold">Book & Pay</h4>
              <p className="text-sm text-gray-600 mt-2">Reserve seats and pay securely with mobile money or your card.</p>
            </div>
            <div className="card">
              <h4 className="font-semibold">Tap & Go</h4>
              <p className="text-sm text-gray-600 mt-2">Recharge your bus card directly from the web platform.</p>
            </div>
          </div>
        </div>

        <div className="flex-1 hidden lg:block">
          <div className="h-80 rounded-lg overflow-hidden bg-cover bg-center shadow" style={{backgroundImage: `url('/images/hero-blur.jpg')`}} />
        </div>
      </section>
    </div>
  )
}

// ---------------------------
// FILE: pages/login.tsx
import React, { useState } from 'react'
import Router from 'next/router'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: replace with real auth
    console.log('login', { email, password })
    Router.push('/')
  }

  return (
    <div className="max-w-md mx-auto mt-12 card">
      <h2 className="text-2xl font-semibold mb-4">Sign In</h2>
      <form onSubmit={submit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-2 border rounded" required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded" required />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Sign In</button>
      </form>
    </div>
  )
}

// ---------------------------
// FILE: pages/signup.tsx
import React, { useState } from 'react'
import Router from 'next/router'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: call API to create user
    console.log('signup', { name, email, phone, password })
    Router.push('/')
  }

  return (
    <div className="max-w-md mx-auto mt-12 card">
      <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
      <form onSubmit={submit} className="space-y-4">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full px-4 py-2 border rounded" required />
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full px-4 py-2 border rounded" required />
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone number" className="w-full px-4 py-2 border rounded" required />
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full px-4 py-2 border rounded" required />
        <button className="w-full bg-green-600 text-white py-2 rounded">Create account</button>
      </form>
    </div>
  )
}

// ---------------------------
// FILE: pages/view-map.tsx
import React from 'react'

export default function ViewMap() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Live Map</h2>
      <div className="h-[500px] rounded shadow bg-white flex items-center justify-center">
        {/* Placeholder for map - replace with Mapbox or Leaflet integration */}
        <p className="text-gray-500">Map placeholder — integrate Mapbox/Leaflet here for live GPS tracking.</p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card"> <h4 className="font-semibold">Bus 205</h4><p className="text-sm text-gray-600">Next stop: Nyabugogo — ETA 8 mins</p></div>
        <div className="card"> <h4 className="font-semibold">Bus 302</h4><p className="text-sm text-gray-600">Next stop: Remera — ETA 12 mins</p></div>
        <div className="card"> <h4 className="font-semibold">Bus 117</h4><p className="text-sm text-gray-600">Next stop: Kimironko — ETA 4 mins</p></div>
      </div>
    </div>
  )
}

// ---------------------------
// FILE: pages/book-seat.tsx
import React, { useState } from 'react'

const sampleBuses = [
  { id: 205, from: 'Nyabugogo', to: 'Remera', time: '08:00', seats: 16 },
  { id: 302, from: 'Kimironko', to: 'Kigali City', time: '09:00', seats: 8 }
]

export default function BookSeat() {
  const [selectedBus, setSelectedBus] = useState<number | null>(null)
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null)

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Book a Seat</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 card">
          <h3 className="font-semibold mb-2">Search</h3>
          <label className="block text-sm text-gray-600 mb-1">From</label>
          <input className="w-full px-3 py-2 border rounded mb-3" placeholder="Nyabugogo" />

          <label className="block text-sm text-gray-600 mb-1">To</label>
          <input className="w-full px-3 py-2 border rounded mb-3" placeholder="Remera" />

          <label className="block text-sm text-gray-600 mb-1">Date</label>
          <input type="date" className="w-full px-3 py-2 border rounded mb-3" />
        </div>

        <div className="md:col-span-2">
          <div className="card mb-4">
            <h3 className="font-semibold mb-2">Available Buses</h3>
            <div className="space-y-3">
              {sampleBuses.map(b => (
                <div key={b.id} className="flex items-center justify-between border p-3 rounded">
                  <div>
                    <div className="font-semibold">Bus {b.id} — {b.from} → {b.to}</div>
                    <div className="text-sm text-gray-600">Departs at {b.time} — {b.seats} seats</div>
                  </div>
                  <div>
                    <button onClick={() => setSelectedBus(b.id)} className="px-3 py-2 bg-blue-600 text-white rounded">Select</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedBus && (
            <div className="card">
              <h3 className="font-semibold mb-2">Select Seat for Bus {selectedBus}</h3>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 16 }).map((_, i) => {
                  const seat = `A${i+1}`
                  const taken = false // mock
                  const selected = seat === selectedSeat
                  return (
                    <button key={seat} onClick={() => setSelectedSeat(seat)} className={`px-3 py-2 border rounded ${taken ? 'bg-red-200 cursor-not-allowed' : selected ? 'bg-blue-600 text-white' : 'bg-white'}`} disabled={taken}>{seat}</button>
                  )
                })}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm">Selected Seat: <strong>{selectedSeat ?? '—'}</strong></div>
                  <div className="text-sm text-gray-600">Price: <strong>500 RWF</strong></div>
                </div>
                <div>
                  <button className="px-4 py-2 bg-green-600 text-white rounded" disabled={!selectedSeat}>Proceed to Payment</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

