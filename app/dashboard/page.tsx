'use client';

import { useState } from 'react';
import { Server, Cpu, HardDrive, Users, Play, Square, RotateCw, Settings, LogOut } from 'lucide-react';

interface ServerData {
  id: number;
  name: string;
  game: string;
  status: 'online' | 'offline' | 'starting';
  cpu: number;
  memory: number;
  players: string;
}

export default function Dashboard() {
  const [servers, setServers] = useState<ServerData[]>([
    { id: 1, name: "Survival Realm", game: "Minecraft 1.21", status: "online", cpu: 42, memory: 68, players: "23/100" },
    { id: 2, name: "Factions PVP", game: "Minecraft", status: "online", cpu: 81, memory: 45, players: "47/64" },
    { id: 3, name: "Valheim Realm", game: "Valheim", status: "offline", cpu: 0, memory: 0, players: "0/12" },
  ]);

  const [activeServer, setActiveServer] = useState<number | null>(1);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([
    "[INFO] Server started successfully",
    "[INFO] Loading world 'world'...",
    "[INFO] Done (12.345s)! For help, type \"help\"",
  ]);

  const toggleServer = (id: number) => {
    setServers(prev => prev.map(s => 
      s.id === id 
        ? { ...s, status: s.status === 'online' ? 'offline' : 'online' } 
        : s
    ));
  };

  const sendCommand = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock command
    setConsoleOutput(prev => [...prev, "> /say Hello from Nexlify!"]);
  };

  const activeSrv = servers.find(s => s.id === activeServer);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      {/* Sidebar */}
      <div className="w-72 border-r border-white/10 bg-zinc-950 flex flex-col">
        <div className="p-6 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-500 via-cyan-400 to-pink-500 rounded-2xl flex items-center justify-center">
            <Server className="w-5 h-5" />
          </div>
          <div className="font-bold text-2xl tracking-tighter">NEXLIFY</div>
        </div>

        <div className="p-4">
          <div className="uppercase text-xs tracking-widest text-zinc-500 px-4 mb-2 mt-6">MAIN</div>
          <div className="space-y-1">
            {['Dashboard', 'Servers', 'Files', 'Console', 'Backups', 'Settings'].map((item, i) => (
              <div key={i} className={`px-4 py-3 rounded-xl flex items-center gap-3 text-sm cursor-pointer transition-colors ${i === 1 ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}>
                <Server className="w-4 h-4" /> {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5">
            <div className="w-9 h-9 bg-zinc-700 rounded-full" />
            <div className="text-sm">
              <div>Alex Rivera</div>
              <div className="text-emerald-400 text-xs">@arivera</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Nav */}
        <div className="h-16 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl flex items-center px-8 justify-between z-10">
          <div className="flex items-center gap-8">
            <div className="font-semibold text-lg">Servers</div>
            <div className="text-sm text-zinc-400">3 total • 2 running</div>
          </div>
          
          <button 
            onClick={() => alert('New server creation modal would open here')}
            className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-2xl text-sm font-medium hover:bg-white/90"
          >
            <span>+</span> New Server
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Server List */}
          <div className="w-96 border-r border-white/10 bg-zinc-950 overflow-auto p-6">
            <div className="text-sm uppercase tracking-widest text-zinc-500 mb-4">YOUR SERVERS</div>
            
            {servers.map(server => (
              <div 
                key={server.id}
                onClick={() => setActiveServer(server.id)}
                className={`p-5 rounded-2xl mb-3 cursor-pointer transition-all border ${activeServer === server.id ? 'border-cyan-400 bg-zinc-900' : 'border-white/10 hover:border-white/30'}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium">{server.name}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{server.game}</div>
                  </div>
                  <div className={`px-3 py-0.5 text-xs rounded-full ${server.status === 'online' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-800 text-zinc-400'}`}>
                    {server.status}
                  </div>
                </div>
                
                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="text-zinc-500">CPU</div>
                    <div className="font-mono">{server.cpu}%</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">MEM</div>
                    <div className="font-mono">{server.memory}%</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">PLAYERS</div>
                    <div className="font-mono text-emerald-400">{server.players}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Server View */}
          {activeSrv && (
            <div className="flex-1 p-8 overflow-auto">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="text-4xl font-bold tracking-tight">{activeSrv.name}</div>
                      <div className="px-4 py-1 text-xs bg-emerald-500/10 text-emerald-400 rounded-full self-center">ONLINE</div>
                    </div>
                    <p className="text-zinc-400 mt-1">{activeSrv.game}</p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => toggleServer(activeSrv.id)}
                      className="flex items-center gap-2 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black rounded-2xl font-medium transition-all"
                    >
                      {activeSrv.status === 'online' ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {activeSrv.status === 'online' ? 'STOP' : 'START'}
                    </button>
                    
                    <button className="flex items-center gap-2 px-6 py-3 border border-white/20 hover:bg-white/5 rounded-2xl">
                      <RotateCw className="w-4 h-4" /> Restart
                    </button>
                  </div>
                </div>

                {/* Resource Usage */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                  <div className="glass p-6 rounded-3xl">
                    <div className="flex items-center gap-4">
                      <Cpu className="text-cyan-400" />
                      <div>
                        <div className="text-sm text-zinc-400">CPU USAGE</div>
                        <div className="text-5xl font-mono tabular-nums">{activeSrv.cpu}<span className="text-2xl">%</span></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass p-6 rounded-3xl">
                    <div className="flex items-center gap-4">
                      <HardDrive className="text-cyan-400" />
                      <div>
                        <div className="text-sm text-zinc-400">MEMORY</div>
                        <div className="text-5xl font-mono tabular-nums">{activeSrv.memory}<span className="text-2xl">%</span></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass p-6 rounded-3xl">
                    <div className="flex items-center gap-4">
                      <Users className="text-cyan-400" />
                      <div>
                        <div className="text-sm text-zinc-400">PLAYERS</div>
                        <div className="text-5xl font-mono tabular-nums">{activeSrv.players}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Console */}
                <div className="glass rounded-3xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-black/40">
                    <div className="font-medium flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                      LIVE CONSOLE
                    </div>
                    <div className="text-xs text-zinc-500">pterodactyl-node-01 • us-east</div>
                  </div>
                  
                  <div className="h-96 font-mono text-sm p-6 bg-black/70 overflow-auto text-emerald-300/90 space-y-1" id="console">
                    {consoleOutput.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  
                  <form onSubmit={sendCommand} className="border-t border-white/10 p-4 flex gap-3 bg-black/60">
                    <input 
                      type="text" 
                      placeholder="Type a command... (e.g. /list)" 
                      className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-cyan-400"
                    />
                    <button type="submit" className="px-8 bg-white text-black rounded-2xl font-medium">SEND</button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
                  </div>
                  
                  <div className="h-96 font-mono text-sm p-6 bg-black/70 overflow-auto text-emerald-300/90 space-y-1" id="console">
                    {consoleOutput.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  
                  <form onSubmit={sendCommand} className="border-t border-white/10 p-4 flex gap-3 bg-black/60">
                    <input 
                      type="text" 
                      placeholder="Type a command... (e.g. /list)" 
                      className="flex-1 bg-zinc-900 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-cyan-400"
                    />
                    <button type="submit" className="px-8 bg-white text-black rounded-2