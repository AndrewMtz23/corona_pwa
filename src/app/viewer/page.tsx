import ScheduleList from '@/components/ScheduleList';
import PWAInstall from '@/components/PWAInstall';
import Link from 'next/link';
import { Home, Calendar } from 'lucide-react';

export default function ViewerPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-yellow-500 mb-2 flex items-center gap-3">
              <Calendar className="w-10 h-10" />
              Corona Festival
            </h1>
            <p className="text-gray-400">Programación y Horarios</p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-700 transition"
          >
            <Home className="w-4 h-4" />
            Inicio
          </Link>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-300">
            ⚡ Los horarios se actualizan en tiempo real. 
            <span className="text-yellow-500 font-semibold"> Instala la app</span> para acceder offline.
          </p>
        </div>

        {/* Schedule List */}
        <ScheduleList />

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>🍺 Corona Festival 2026 - Powered by PWA Technology</p>
        </div>
      </div>

      <PWAInstall />
    </main>
  );
}
