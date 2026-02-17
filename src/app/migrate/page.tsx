'use client';

import { useState } from 'react';
import { scheduleAdapter } from '@/lib/adapter';
import Link from 'next/link';
import { Home, FileJson, ArrowRight, Check } from 'lucide-react';

const legacyData = [
  {
    banda: "Los Ángeles Azules",
    genero: "Cumbia",
    inicio: "20:00",
    fin: "21:30",
    escenario: "Escenario Principal",
    fecha: "2026-03-15"
  },
  {
    banda: "Café Tacvba",
    genero: "Rock Alternativo",
    inicio: "22:00",
    fin: "23:30",
    escenario: "Escenario Principal",
    fecha: "2026-03-15"
  },
  {
    banda: "Natalia Lafourcade",
    genero: "Pop/Folk",
    inicio: "18:00",
    fin: "19:00",
    escenario: "Escenario Corona",
    fecha: "2026-03-15"
  }
];

export default function MigratePage() {
  const [transformed, setTransformed] = useState<any[]>([]);
  const [migrated, setMigrated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleTransform = () => {
    const transformedData = legacyData.map(legacy => 
      scheduleAdapter.adaptLegacySchedule(legacy)
    );
    setTransformed(transformedData);
  };

  const handleMigrate = async () => {
    setLoading(true);
    setMessage('');

    try {
      // Primero crear las bandas
      for (const data of transformed) {
        // Crear banda
        const bandRes = await fetch('/api/bands', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.bandName,
            genre: data.genre
          })
        });

        const band = await bandRes.json();

        // Crear horario
        await fetch('/api/schedules', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bandId: band.id,
            startTime: data.startTime.toISOString(),
            endTime: data.endTime.toISOString(),
            stage: data.stage
          })
        });
      }

      setMigrated(true);
      setMessage('✅ ¡Migración completada exitosamente!');
    } catch (err: any) {
      setMessage(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-yellow-500 mb-2 flex items-center gap-3">
              <FileJson className="w-10 h-10" />
              Migración de Datos Legacy
            </h1>
            <p className="text-gray-400">
              Demostración del patrón Adapter transformando datos antiguos
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-700 transition"
          >
            <Home className="w-4 h-4" />
            Inicio
          </Link>
        </div>

        {/* Info */}
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-8">
          <h3 className="font-bold text-blue-400 mb-2">ℹ️ ¿Qué hace esta página?</h3>
          <p className="text-sm text-gray-300">
            Esta página demuestra el <strong>Patrón Adapter</strong> en acción. 
            Transforma datos en formato legacy (JSON viejo) al nuevo formato de la base de datos, 
            validándolos con el <strong>Patrón Mediator</strong> antes de insertarlos.
          </p>
        </div>

        {/* Grid de comparación */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Datos Legacy */}
          <div className="bg-zinc-900 rounded-lg p-6 border border-red-500/30">
            <h2 className="text-xl font-bold text-red-400 mb-4">
              📦 Formato Legacy (Viejo)
            </h2>
            <pre className="bg-black p-4 rounded text-xs overflow-x-auto text-gray-300">
{JSON.stringify(legacyData, null, 2)}
            </pre>
          </div>

          {/* Datos Transformados */}
          <div className="bg-zinc-900 rounded-lg p-6 border border-green-500/30">
            <h2 className="text-xl font-bold text-green-400 mb-4">
              ✨ Formato Nuevo (Transformado)
            </h2>
            {transformed.length === 0 ? (
              <div className="bg-black p-4 rounded text-center text-gray-500">
                Haz clic en "Transformar" para ver el resultado
              </div>
            ) : (
              <pre className="bg-black p-4 rounded text-xs overflow-x-auto text-gray-300">
{JSON.stringify(transformed, null, 2)}
              </pre>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!transformed.length && (
            <button
              onClick={handleTransform}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded transition"
            >
              <ArrowRight className="w-5 h-5" />
              1. Transformar con Adapter
            </button>
          )}

          {transformed.length > 0 && !migrated && (
            <button
              onClick={handleMigrate}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-bold rounded transition disabled:opacity-50"
            >
              <Check className="w-5 h-5" />
              {loading ? 'Migrando...' : '2. Migrar a BD (con Mediator)'}
            </button>
          )}

          {migrated && (
            <Link
              href="/admin"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded transition"
            >
              Ver en Admin
            </Link>
          )}
        </div>

        {/* Message */}
        {message && (
          <div className={`mt-6 p-4 rounded border text-center font-medium ${
            message.includes('✅') 
              ? 'bg-green-500/10 border-green-500 text-green-400'
              : 'bg-red-500/10 border-red-500 text-red-400'
          }`}>
            {message}
          </div>
        )}

        {/* Explanation */}
        <div className="mt-12 bg-zinc-900 rounded-lg p-6 border border-yellow-500/20">
          <h3 className="text-xl font-bold text-yellow-500 mb-4">
            🎯 Flujo de Transformación
          </h3>
          <ol className="space-y-3 text-gray-300">
            <li className="flex gap-3">
              <span className="font-bold text-yellow-500">1.</span>
              <div>
                <strong>Adapter</strong> recibe el JSON legacy con formato:{' '}
                <code className="bg-black px-2 py-1 rounded text-xs">
                  {`{banda, genero, inicio: "14:00", fin: "15:00"}`}
                </code>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-500">2.</span>
              <div>
                <strong>Adapter</strong> transforma a objetos Date completos y estructura nueva
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-500">3.</span>
              <div>
                <strong>Mediator</strong> valida que no haya traslapes de horarios
              </div>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-yellow-500">4.</span>
              <div>
                Si todo es válido, se inserta en la base de datos con Prisma
              </div>
            </li>
          </ol>
        </div>
      </div>
    </main>
  );
}
