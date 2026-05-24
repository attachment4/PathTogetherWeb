export default function PathTogetherWebsite() {
  const features = [
    {
      title: 'AI Productivity',
      desc: 'Smart scheduling, focus optimization and intelligent planning powered by AI.',
    },
    {
      title: 'Cross Platform',
      desc: 'Sync seamlessly between desktop, mobile and web in real time.',
    },
    {
      title: 'Minimal Workflow',
      desc: 'Clean distraction-free interface designed for deep work sessions.',
    },
  ];

  return (
    <div className="bg-black text-white overflow-hidden min-h-screen selection:bg-white selection:text-black">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-120px] left-[-100px] w-[500px] h-[500px] bg-white/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-white/5 blur-[160px] rounded-full" />
      </div>

      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-black/30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white text-black flex items-center justify-center font-bold text-lg shadow-[0_0_40px_rgba(255,255,255,0.25)]">
              P
            </div>

            <div>
              <h1 className="font-semibold text-lg tracking-tight">PathTogether</h1>
              <p className="text-xs text-white/40">Productivity Ecosystem</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-sm text-white/60">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#desktop" className="hover:text-white transition">Desktop</a>
            <a href="#download" className="hover:text-white transition">Download</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
          </nav>

          <button className="bg-white text-black px-5 py-3 rounded-2xl font-medium hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
            Launch App
          </button>
        </div>
      </header>

      <section className="relative pt-44 pb-32 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-3 border border-white/10 bg-white/5 backdrop-blur-xl rounded-full px-5 py-2 mb-8 animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_20px_white]" />
              <span className="text-sm text-white/70">AI-powered productivity platform</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.9]">
              Focus
              <br />
              Without
              <br />
              Limits.
            </h1>

            <p className="mt-8 text-lg text-white/50 max-w-xl leading-relaxed">
              Minimal task management built for creators, founders and teams.
              Organize everything with a premium productivity experience across
              desktop, mobile and web.
            </p>

            <div className="mt-12 flex flex-wrap gap-5">
              <button className="bg-white text-black px-8 py-5 rounded-3xl font-semibold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_60px_rgba(255,255,255,0.25)]">
                Download for macOS
              </button>

              <button className="border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-5 rounded-3xl font-medium hover:bg-white/10 transition-all duration-300">
                Watch Demo
              </button>
            </div>

            <div className="mt-16 flex items-center gap-10 text-white/40 text-sm">
              <div>
                <h3 className="text-3xl text-white font-bold">120K+</h3>
                Active users
              </div>

              <div>
                <h3 className="text-3xl text-white font-bold">4.9★</h3>
                App rating
              </div>

              <div>
                <h3 className="text-3xl text-white font-bold">24/7</h3>
                Cloud sync
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-white/10 blur-[140px] rounded-full" />

            <div className="relative w-full max-w-[760px] rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.03] backdrop-blur-2xl shadow-[0_0_120px_rgba(255,255,255,0.08)] overflow-hidden animate-[float_8s_ease-in-out_infinite]">
              <div className="h-14 border-b border-white/5 flex items-center px-6 gap-3 bg-black/20">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/5" />
              </div>

              <div className="p-8">
                <div className="flex gap-6">
                  <div className="w-[220px] rounded-3xl border border-white/5 bg-black/30 p-5">
                    <h3 className="text-white/40 text-sm mb-6">Workspace</h3>

                    <div className="space-y-3">
                      {['Today', 'Upcoming', 'Focus', 'Analytics'].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl px-4 py-3 bg-white/5 hover:bg-white/10 transition"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex-1 space-y-5">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="rounded-3xl border border-white/5 bg-white/[0.03] p-6 hover:border-white/15 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-semibold">
                              Build desktop experience
                            </h3>
                            <p className="text-white/40 mt-2">
                              Design system · UI · Animations
                            </p>
                          </div>

                          <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center font-bold shadow-[0_0_40px_rgba(255,255,255,0.25)]">
                            ✓
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p className="text-white/40 uppercase tracking-[0.4em] text-sm">
              Features
            </p>

            <h2 className="text-5xl md:text-7xl font-black mt-6 tracking-[-0.05em] leading-tight">
              Built For
              <br />
              Modern Focus.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-[36px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] backdrop-blur-2xl p-8 hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_0_80px_rgba(255,255,255,0.08)]"
              >
                <div className="w-16 h-16 rounded-3xl bg-white text-black flex items-center justify-center font-bold text-2xl shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                  ✦
                </div>

                <h3 className="text-3xl font-bold mt-8 tracking-tight">
                  {feature.title}
                </h3>

                <p className="text-white/45 mt-5 leading-relaxed text-lg">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="desktop" className="relative py-32 px-8">
        <div className="max-w-7xl mx-auto rounded-[48px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-3xl overflow-hidden shadow-[0_0_100px_rgba(255,255,255,0.06)]">
          <div className="grid lg:grid-cols-2 gap-12 items-center p-14 lg:p-20">
            <div>
              <p className="text-white/40 uppercase tracking-[0.3em] text-sm">
                Desktop Experience
              </p>

              <h2 className="text-5xl md:text-6xl font-black tracking-[-0.05em] mt-6 leading-tight">
                Designed Like
                <br />
                A Native App.
              </h2>

              <p className="mt-8 text-white/50 text-lg leading-relaxed max-w-xl">
                Lightning fast desktop workflows with keyboard shortcuts,
                real-time sync, AI planning and deep focus sessions.
              </p>

              <div className="mt-12 flex gap-5 flex-wrap">
                <button className="bg-white text-black px-8 py-5 rounded-3xl font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_60px_rgba(255,255,255,0.2)]">
                  Download Windows
                </button>

                <button className="border border-white/10 bg-white/5 px-8 py-5 rounded-3xl hover:bg-white/10 transition-all duration-300">
                  Download macOS
                </button>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute inset-0 bg-white/10 blur-[120px] rounded-full" />

              <div className="relative w-full max-w-[500px] rounded-[40px] border border-white/10 bg-black/40 backdrop-blur-2xl p-8 rotate-[-6deg] hover:rotate-0 transition-all duration-700 shadow-[0_0_120px_rgba(255,255,255,0.08)]">
                <div className="space-y-5">
                  {[1,2,3,4].map((item)=>(
                    <div key={item} className="rounded-3xl bg-white/[0.04] border border-white/5 p-5 hover:bg-white/[0.08] transition-all duration-300">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">Focus Session</h3>
                          <p className="text-white/40 mt-2">Deep work · 90 minutes</p>
                        </div>

                        <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center font-bold">
                          {item}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="relative py-40 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white/50 mb-10">
            Available everywhere
          </div>

          <h2 className="text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.9]">
            Download
            <br />
            PathTogether.
          </h2>

          <p className="mt-10 text-xl text-white/45 max-w-2xl mx-auto leading-relaxed">
            Experience the next generation productivity workspace with AI,
            real-time sync and minimal workflows.
          </p>

          <div className="mt-16 flex flex-wrap justify-center gap-6">
            <button className="bg-white text-black px-10 py-6 rounded-[28px] text-lg font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_80px_rgba(255,255,255,0.25)]">
              Download for macOS
            </button>

            <button className="border border-white/10 bg-white/5 backdrop-blur-xl px-10 py-6 rounded-[28px] text-lg font-medium hover:bg-white/10 transition-all duration-300">
              Download for Windows
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-10 px-8 text-white/30 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6">
          <p>© 2026 PathTogether. All rights reserved.</p>

          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
