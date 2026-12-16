import Link from 'next/link'

const services = [
  {
    name: 'FRP Support',
    description: 'Authorised Google account recovery assistance.',
    icon: '🔓',
  },
  {
    name: 'Android Unlocking',
    description: 'Supported Android device unlocking services.',
    icon: '📱',
  },
  {
    name: 'Software Services',
    description: 'Selected Android software and device services.',
    icon: '⚙️',
  },
  {
    name: 'Device Support',
    description: 'Professional assistance for supported Android models.',
    icon: '🛠️',
  },
]

const brands = [
  'Samsung',
  'Tecno',
  'Infinix',
  'Xiaomi',
  'Oppo',
  'Vivo',
  'Huawei',
  'Others',
]

export default function Home() {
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
            <Link href="#services" className="hover:text-yellow-400">Services</Link>
            <Link href="#brands" className="hover:text-yellow-400">Brands</Link>
            <Link href="#contact" className="hover:text-yellow-400">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-full border border-yellow-500 px-5 py-2 text-sm font-semibold text-yellow-400 transition hover:bg-yellow-500/10"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-yellow-500 px-5 py-2 text-sm font-bold text-black transition hover:bg-yellow-400"
            >
              Register
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 transition hover:border-yellow-400 hover:text-yellow-400"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-5 text-sm font-bold tracking-[0.3em] text-yellow-400">
              ANDROID UNLOCKING SERVICES
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              UNLOCK MORE.
              <span className="block text-yellow-400">DO MORE.</span>
            </h1>

            <p className="mt-7 max-w-xl leading-8 text-gray-400">
              Professional Android phone unlocking and software services.
              Reliable support for supported devices, with convenient
              customer service from Bultaun UnlockPhone Services.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="rounded-lg bg-yellow-500 px-7 py-4 font-bold text-black transition hover:bg-yellow-400"
              >
                Submit Unlock Order
              </Link>

              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-gray-600 px-7 py-4 font-bold hover:border-yellow-400"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-yellow-600/30 bg-gradient-to-br from-[#29200D] to-[#111111] p-10 text-center shadow-2xl">
            <div className="text-8xl">📱</div>
            <h2 className="mt-6 text-3xl font-black text-yellow-400">
              BULTAUN
            </h2>
            <p className="mt-2 tracking-[0.2em] text-gray-300">
              UNLOCKPHONE SERVICES
            </p>
            <div className="mx-auto mt-8 h-1 w-24 rounded bg-yellow-500" />
            <p className="mt-6 text-sm text-gray-400">
              UNLOCK ANDROID PHONES ONLY
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#111111] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold tracking-widest text-yellow-400">
              WHAT WE OFFER
            </p>
            <h2 className="mt-3 text-4xl font-black">OUR SERVICES</h2>
            <p className="mt-4 text-gray-400">
              Explore our available Android device services.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.name}
                className="rounded-2xl border border-gray-800 bg-[#191919] p-7 transition hover:border-yellow-500"
              >
                <div className="text-4xl">{service.icon}</div>
                <h3 className="mt-5 text-xl font-bold text-yellow-400">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="brands" className="px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold tracking-widest text-yellow-400">
            DEVICE COMPATIBILITY
          </p>
          <h2 className="mt-3 text-4xl font-black">SUPPORTED BRANDS</h2>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-gray-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171717] px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-black md:text-4xl">
            HOW IT <span className="text-yellow-400">WORKS</span>
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <div className="text-4xl">01</div>
              <h3 className="mt-3 font-bold text-yellow-400">Choose Service</h3>
              <p className="mt-2 text-sm text-gray-400">
                Select the service suitable for your device.
              </p>
            </div>
            <div>
              <div className="text-4xl">02</div>
              <h3 className="mt-3 font-bold text-yellow-400">Submit Request</h3>
              <p className="mt-2 text-sm text-gray-400">
                Provide your device details and confirm authorisation.
              </p>
            </div>
            <div>
              <div className="text-4xl">03</div>
              <h3 className="mt-3 font-bold text-yellow-400">Track Progress</h3>
              <p className="mt-2 text-sm text-gray-400">
                Follow your order and payment verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-20 text-center">
        <h2 className="text-3xl font-black">
          NEED <span className="text-yellow-400">ASSISTANCE?</span>
        </h2>
        <p className="mt-4 text-gray-400">
          Contact Bultaun UnlockPhone Services for assistance.
        </p>
        <a
          href="https://wa.me"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-lg bg-yellow-500 px-8 py-4 font-bold text-black"
        >
          Chat With Us on WhatsApp
        </a>
        <p className="mt-6 text-sm text-gray-400">
          bultaununlockphone@gmail.com
        </p>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Bultaun UnlockPhone Services.
        All rights reserved.
        <p className="mt-2 text-yellow-500">UNLOCK ANDROID PHONES ONLY.</p>
      </footer>
    </main>
  )
}

