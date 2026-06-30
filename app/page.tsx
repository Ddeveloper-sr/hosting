import Image from "next/image";

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Server, Users, Zap, Shield, Star, ArrowRight, Play, Cpu } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-2xl tracking-tighter">NEXLIFY</div>
              <div className="text-[10px] text-zinc-500 -mt-1">PTERODACTYL HOSTING</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
            <a href="#dashboard" className="hover:text-cyan-400 transition-colors">Dashboard Demo</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Docs</a>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard" 
              className="px-6 py-2.5 bg-white text-black rounded-full font-medium hover:bg-white/90 transition-all flex items-center gap-2 text-sm"
            >
              Launch Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:50px_50px]"></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            Enterprise Pterodactyl Platform
          </div>
          
          <h1 className="text-7xl md:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-white via-white to-zinc-400 bg-clip-text text-transparent">
            THE ULTIMATE<br />HOSTING PANEL
          </h1>
          
          <p className="max-w-2xl mx-auto text-2xl text-zinc-400 mb-12">
            Scalable. Secure. Blazing Fast.<br />
            Game servers, apps, bots — all in one enterprise platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/dashboard"
              className="group px-10 py-4 bg-white hover:bg-white/90 text-black rounded-2xl font-semibold flex items-center justify-center gap-3 text-lg transition-all hover:scale-[1.02]"
            >
              Get Started Free
              <Play className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            
            <a 
              href="#features"
              className="px-10 py-4 border border-white/30 hover:bg-white/5 rounded-2xl font-medium flex items-center justify-center gap-3 text-lg transition-all"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-16 text-sm text-zinc-500 flex items-center justify-center gap-8">
            <div>POWERED BY PTERODACTYL</div>
            <div>TRUSTED BY 12,459 GAMERS</div>
            <div>99.99% UPTIME</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-cyan-400 text-sm tracking-[3px] uppercase mb-3">POWERFUL FEATURES</div>
            <h2 className="text-5xl font-semibold tracking-tight">Built for the future of hosting</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Server className="w-8 h-8" />,
                title: "Instant Server Creation",
                desc: "Deploy Minecraft, ARK, Rust, and 200+ other games in seconds."
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Real-time Console",
                desc: "Live terminal with WebSocket streaming and command history."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Enterprise Security",
                desc: "2FA, OAuth, role-based access, and advanced DDoS protection."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Multi-Region Nodes",
                desc: "Deploy across 12 global locations with automatic failover."
              },
              {
                icon: <Cpu className="w-8 h-8" />,
                title: "Resource Analytics",
                desc: "Beautiful real-time graphs for CPU, RAM, Network & Disk."
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "AI Assistant",
                desc: "Smart troubleshooting, auto-optimization and plugin recommendations."
              }
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl group hover:border-cyan-400/50 border border-white/10 transition-all hover:-translate-y-1">
                <div className="text-cyan-400 mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section id="dashboard" className="py-24 bg-zinc-950 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold tracking-tighter mb-4">Admin & User Dashboards</h2>
            <p className="text-xl text-zinc-400">Experience the full control panel right now</p>
          </div>
          
          <div className="bg-zinc-900 rounded-3xl p-2 shadow-2xl border border-white/10">
            <div className="bg-black rounded-2xl overflow-hidden">
              {/* Fake Dashboard Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-8 py-4 bg-zinc-950">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl" />
                  <div>
                    <div className="font-semibold">My Servers</div>
                    <div className="text-xs text-emerald-400">4 Online • 2 Suspended</div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="px-5 py-2 bg-white/5 rounded-xl text-sm flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> LIVE
                  </div>
                  <button className="px-6 py-2 bg-white text-black rounded-xl text-sm font-medium">Create Server</button>
                </div>
              </div>
              
              {/* Servers Grid */}
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Survival Realm", game: "Minecraft", status: "online", cpu: "34%", players: "12/100" },
                  { name: "Factions PVP", game: "Minecraft", status: "online", cpu: "67%", players: "41/80" },
                  { name: "Valheim World", game: "Valheim", status: "offline", cpu: "0%", players: "0/16" }
                ].map((server, index) => (
                  <div key={index} className="glass rounded-2xl p-6 border border-white/10 hover:border-white/30 group">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="font-semibold text-lg">{server.name}</div>
                        <div className="text-sm text-zinc-500">{server.game}</div>
                      </div>
                      <div className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full ${server.status === 'online' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-700 text-zinc-400'}`}>
                        {server.status}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-400">CPU</span>
                        <span className="font-mono">{server.cpu}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded overflow-hidden">
                        <div className={`h-full ${server.status === 'online' ? 'bg-cyan-400' : 'bg-zinc-700'}`} style={{width: server.cpu}}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-400">Players</span>
                        <span className="font-mono text-emerald-400">{server.players}</span>
                      </div>
                    </div>
                    
                    <div className="mt-8 flex gap-3">
                      <button className="flex-1 py-3 text-sm border border-white/20 rounded-xl hover:bg-white/5">Console</button>
                      <button className="flex-1 py-3 text-sm bg-white text-black rounded-xl">Manage</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center border-t border-white/10">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-5xl font-bold tracking-tight mb-6">Ready to host like a pro?</h2>
          <p className="text-xl text-zinc-400 mb-10">Join thousands of server owners running on Nexlify.</p>
          
          <Link href="/dashboard" className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold rounded-2xl text-xl hover:brightness-110 transition">
            Start Free Trial — No Card Required
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 py-16 text-sm text-zinc-500">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-xl">NEXLIFY</span>
            </div>
            <div>© 2026 Nexlify Inc.</div>
          </div>
          <div>Product</div>
          <div>Company</div>
          <div>Legal</div>
        </div>
      </footer>
    </div>
  );
}
       <Link href="/dashboard" className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-semibold rounded-2xl text-xl hover:brightness-110 transition">
            Start Free Trial — No Card Required
          </Link>
        </div>
      </section>

