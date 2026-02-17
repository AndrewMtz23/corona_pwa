'use client';

import { useState } from 'react';
import ScheduleForm from '@/components/ScheduleForm';
import ScheduleList from '@/components/ScheduleList';
import PWAInstall from '@/components/PWAInstall';
import Link from 'next/link';
import { Home, Music, Plus } from 'lucide-react';

export default function AdminPage() {
  const [showBandForm, setShowBandForm] = useState(false);
  const [bandName, setBandName] = useState('');
  const [bandGenre, setBandGenre] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCreateBand = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/bands', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: bandName, genre: bandGenre })
      });

      if (!res.ok) throw new Error('Error al crear banda');

      setMessage('✅ Banda creada exitosamente');
      setBandName('');
      setBandGenre('');
      setShowBandForm(false);
      
      // Recargar para ver la nueva banda
      setTimeout(() => window.location.reload(), 1000);
    } catch (err) {
      setMessage('❌ Error al crear banda');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-yellow-500 mb-2">
              Panel de Administración
            </h1>
            <p className="text-gray-400">Gestiona bandas y horarios del festival</p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-700 transition"
          >
            <Home className="w-4 h-4" />
            Inicio
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <button
            onClick={() => setShowBandForm(!showBandForm)}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded transition"
          >
            <Plus className="w-4 h-4" />
            {showBandForm ? 'Cerrar Formulario' : 'Agregar Nueva Banda'}
          </button>
        </div>

        {/* Band Form */}
        {showBandForm && (
          <div className="bg-zinc-900 rounded-lg p-6 border border-yellow-500/20 mb-6">
            <h2 className="text-2xl font-bold text-yellow-500 mb-4 flex items-center gap-2">
              <Music className="w-6 h-6" />
              Nueva Banda
            </h2>

            {message && (
              <div className="mb-4 p-3 bg-zinc-800 rounded border border-zinc-700 text-sm">
                {message}
              </div>
            )}

            <form onSubmit={handleCreateBand} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Nombre de la Banda
                </label>
                <input
                  type="text"
                  value={bandName}
                  onChange={(e) => setBandName(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
                  placeholder="Ej. The Strokes"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Género
                </label>
                <input
                  type="text"
                  value={bandGenre}
                  onChange={(e) => setBandGenre(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
                  placeholder="Ej. Rock Indie"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded transition disabled:opacity-50"
              >
                {loading ? 'Creando...' : 'Crear Banda'}
              </button>
            </form>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Schedule Form */}
          <div>
            <ScheduleForm />
          </div>

          {/* Schedule List */}
          <div>
            <h2 className="text-2xl font-bold text-yellow-500 mb-4">
              Horarios Programados
            </h2>
            <ScheduleList />
          </div>
        </div>
      </div>

      <PWAInstall />
    </main>
  );
}
