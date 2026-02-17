import Link from 'next/link';
import { Calendar, Users, FileJson } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-yellow-500 mb-4">
            🍺 Corona Festival
          </h1>
          <p className="text-xl text-gray-400">
            Sistema de Gestión de Horarios - PWA
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Admin */}
          <Link href="/admin">
            <div className="bg-zinc-900 border border-yellow-500/20 rounded-lg p-8 hover:border-yellow-500 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-yellow-500/20 rounded-full group-hover:bg-yellow-500/30 transition">
                  <Calendar className="w-12 h-12 text-yellow-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">Admin</h2>
              <p className="text-gray-400 text-center text-sm">
                Gestiona bandas y horarios del festival
              </p>
            </div>
          </Link>

          {/* Viewer */}
          <Link href="/viewer">
            <div className="bg-zinc-900 border border-yellow-500/20 rounded-lg p-8 hover:border-yellow-500 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-yellow-500/20 rounded-full group-hover:bg-yellow-500/30 transition">
                  <Users className="w-12 h-12 text-yellow-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">Viewer</h2>
              <p className="text-gray-400 text-center text-sm">
                Consulta la programación del festival
              </p>
            </div>
          </Link>

          {/* Migrate */}
          <Link href="/migrate">
            <div className="bg-zinc-900 border border-yellow-500/20 rounded-lg p-8 hover:border-yellow-500 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-yellow-500/20 rounded-full group-hover:bg-yellow-500/30 transition">
                  <FileJson className="w-12 h-12 text-yellow-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">Migrate</h2>
              <p className="text-gray-400 text-center text-sm">
                Demo de transformación de datos legacy
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Patrón Mediator ✓ | Patrón Adapter ✓ | PWA ✓</p>
        </div>
      </div>
    </main>
  );
}
