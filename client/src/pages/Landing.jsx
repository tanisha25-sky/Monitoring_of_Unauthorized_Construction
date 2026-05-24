import { Link } from 'react-router-dom';

const features = [
  { i: '🚁', t: 'Drone Surveys', d: 'Periodic aerial captures of every ward.' },
  { i: '🤖', t: 'AI Detection', d: 'Auto-compare images to flag unauthorized construction.' },
  { i: '🗺️', t: 'Live City Map', d: 'Interactive Leaflet map with risk markers.' },
  { i: '🔔', t: 'Real-time Alerts', d: 'Instant notifications for field inspectors.' },
  { i: '📊', t: 'Analytics', d: 'Ward-wise & monthly trend dashboards.' },
  { i: '📄', t: 'PDF Reports', d: 'One-click downloadable case reports.' },
];

export default function Landing() {
  return (
    <div className="text-slate-800 dark:text-slate-100">

      {/* HERO IMAGE */}
      <div
        className="h-[500px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/img1.jpg')"
        }}
      >
        <div className="bg-black/60 p-10 rounded-xl text-white text-center">
          <h1 className="text-5xl font-bold mb-4">
            MCD Unauthorized Construction Monitoring
          </h1>

          <p className="text-xl">
            Smart drone surveillance with AI detection
          </p>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900" />

        { <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, white 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        /> }

        <div className="relative max-w-7xl mx-auto px-4 py-24 text-white">
          <span className="badge bg-white/15 text-white">
            Government of India · MCD
          </span>

          <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
            AI-Based Unauthorized
            <br />
            Construction Monitoring
          </h1>

          <p className="mt-4 max-w-2xl text-white/80 text-lg">
            A low-cost, drone-powered surveillance platform that detects illegal
            construction across the city in real time using artificial intelligence.
          </p>

          <div className="mt-8 flex gap-3">
            <Link
              to="/register"
              className="btn bg-white text-brand-700 hover:bg-slate-100"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="btn border border-white/40 text-white hover:bg-white/10"
            >
              Officer Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="bg-slate-100 dark:bg-slate-900/50 py-16"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Features</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {features.map((f) => (
              <div
                key={f.t}
                className="card p-5 hover:-translate-y-0.5 transition"
              >
                <div className="text-3xl">{f.i}</div>

                <h3 className="mt-2 font-semibold">{f.t}</h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {f.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Drone Surveillance Gallery</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <img
            src="/images/images.jpg"
            className="rounded-xl shadow-lg"
            alt="Drone 1"
          />

          <img
            src="/images/img6.jpg"
            className="rounded-xl shadow-lg"
            alt="Drone 2"
          />

          <img
            src="/images/img5.jpg"
            className="rounded-xl shadow-lg"
            alt="Drone 3"
          />
        </div>
      </section>

      <footer className="py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} MCD Monitoring System
      </footer>
    </div>
  );
}