import Link from 'next/link';

export const metadata = {
  title: 'About Us | Metroclap',
  description: 'Metroclap is India\'s largest home services company, connecting you with premium service professionals.',
};

export default function AboutPage() {
  return (
    <div className="bg-white pb-20 selection:bg-brand-500 selection:text-white">
      {/* Dynamic Hero Section */}
      <section className="relative overflow-hidden bg-gray-950 py-24 md:py-36 px-4">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-brand-600 rounded-full mix-blend-screen filter blur-[200px] opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse delay-1000" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-2 text-sm font-bold text-brand-200 mb-8 border border-white/10 backdrop-blur-xl shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping absolute"></span>
            <span className="w-2 h-2 rounded-full bg-brand-500 relative"></span>
            ABOUT METROCLAP
          </div>
          
          <h1 className="text-6xl font-black leading-[1.1] tracking-tight text-white md:text-8xl drop-shadow-2xl">
            Welcome to <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-200 relative">
              Metroclap
              <svg className="absolute -bottom-2 w-full h-3 text-brand-500/50" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3" />
              </svg>
            </span>
          </h1>
          
          <p className="mt-8 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            India's largest home services company. An all-in-one platform connecting you with premium service professionals, from home cleaners to expert technicians.
          </p>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300 group">
              <div className="text-5xl font-black text-white group-hover:text-brand-500 transition-colors">2000+</div>
              <div className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">Trained Pros</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300 group">
              <div className="text-5xl font-black text-white group-hover:text-brand-500 transition-colors">50k+</div>
              <div className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">Customers</div>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300 group col-span-2 md:col-span-1">
              <div className="text-5xl font-black text-white group-hover:text-brand-500 transition-colors">All</div>
              <div className="text-sm font-bold text-gray-400 mt-2 uppercase tracking-widest">Major Cities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section (Overlapping Cards) */}
      <section className="mx-auto max-w-7xl px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          <div className="p-10 md:p-16 flex-1 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-brand-50 rounded-br-full opacity-50"></div>
            <h2 className="text-sm font-black text-brand-600 uppercase tracking-widest mb-4 z-10">Our Mission</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight z-10">
              Transforming the at-home service experience, <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">forever.</span>
            </h3>
            <p className="mt-6 text-lg text-gray-600 font-medium z-10">
              To empower millions of service professionals by delivering services at-home in a way that has never been experienced before.
            </p>
          </div>
          <div className="w-full md:w-2/5 p-4 bg-gray-50 flex items-center justify-center">
            <div className="w-full aspect-square rounded-3xl overflow-hidden relative shadow-lg group">
              <img src="/images/hero.png" alt="Mission" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-bold text-lg italic">"Premium care for your premium space."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Do It Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">How We Do It</h2>
            <div className="w-24 h-1.5 bg-brand-500 mx-auto mt-6 rounded-full"></div>
            <p className="mt-6 text-xl text-gray-600 font-medium">
              We bridges the gap between skilled professionals and your specific home needs through a rigorous quality process.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 hidden md:block -z-10"></div>
            
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="h-16 w-16 shadow-lg shadow-brand-500/20 rounded-full bg-brand-500 text-white flex items-center justify-center text-2xl font-black mb-8 mx-auto ring-8 ring-white">1</div>
              <h4 className="text-2xl font-bold text-center text-gray-900 mb-4">Skilled Professionals</h4>
              <p className="text-gray-600 text-center leading-relaxed">
                We selectively onboard experienced professionals, allowing them to seamlessly connect with users looking for premium services.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="h-16 w-16 shadow-lg shadow-brand-500/20 rounded-full bg-brand-600 text-white flex items-center justify-center text-2xl font-black mb-8 mx-auto ring-8 ring-white">2</div>
              <h4 className="text-2xl font-bold text-center text-gray-900 mb-4">Intensive Training</h4>
              <p className="text-gray-600 text-center leading-relaxed">
                Despite existing expertise, all partners undergo highly intensive training modules before listing their services on Metroclap.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="h-16 w-16 shadow-lg shadow-gray-900/20 rounded-full bg-gray-900 text-white flex items-center justify-center text-2xl font-black mb-8 mx-auto ring-8 ring-white">3</div>
              <h4 className="text-2xl font-bold text-center text-gray-900 mb-4">Smart Matchmaking</h4>
              <p className="text-gray-600 text-center leading-relaxed">
                Our dynamic algorithm instantly identifies best-fit professionals who are closest to your location and available at your requested time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners & Certification Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="relative overflow-hidden rounded-[3rem] p-10 md:p-20 shadow-2xl bg-gray-950">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="absolute -top-[50%] -right-[20%] w-full h-[150%] bg-gradient-to-b from-brand-600/30 to-brand-900/30 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-black text-brand-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-brand-500 inline-block"></span> Partners & Growth
              </h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
                Backing Our <br/>Micro-Entrepreneurs
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
                Metroclap is home to more than <strong className="text-white font-bold">2000+</strong> trained professionals who earn a significantly better livelihood. We fully support them with financing, insurance, and product consumables.
              </p>
              <Link href="/partner/register" className="inline-flex items-center justify-center bg-brand-600 hover:bg-brand-500 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-brand-500/20 transition-all duration-300 hover:scale-105">
                Join our Partner Network
              </Link>
            </div>
            
            <div className="space-y-6">
              {/* Feature Card 1 */}
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center text-2xl">🎓</div>
                  <h4 className="text-2xl font-bold text-white">Excellence Centers</h4>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  We've established 5+ premier training centers across India, housing over 25 elite trainers entirely dedicated to ensuring uncompromised service quality.
                </p>
              </div>

              {/* Feature Card 2 */}
              <div className="bg-brand-600/20 backdrop-blur-xl rounded-3xl p-8 border border-brand-500/30 hover:bg-brand-600/30 transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center text-xl font-black">N</div>
                  <h4 className="text-2xl font-bold text-white">NSDC Partnership</h4>
                </div>
                <p className="text-brand-100 leading-relaxed text-sm">
                  Through our signed MoU with the National Skill Development Corporation (NSDC), we reliably mobilize, meticulously train, and certify professionals nationwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Minimalist Section */}
      <section className="bg-brand-50 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="mb-10 text-brand-500">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
          </div>
          <h2 className="text-sm font-black text-brand-600 uppercase tracking-widest mb-4">Our Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
            Guided by Innovation and Unyielding Integrity
          </h3>
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium mb-10">
            At the core of Metroclap is an executive team that deeply values forward-thinking and a customer-first methodology. Inspiring our divisions to embrace new technologies and perpetually raise the industry standard.
          </p>
          <div className="inline-block relative">
            <span className="absolute -left-6 -top-4 text-6xl text-brand-200 font-serif leading-none">"</span>
            <p className="relative z-10 text-xl font-bold text-gray-900 border-l-4 border-brand-500 pl-6 text-left max-w-2xl mx-auto py-2">
              True leadership means not just guiding, but actively empowering — ensuring both our loyal customers and our dedicated professionals grow directly alongside us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
