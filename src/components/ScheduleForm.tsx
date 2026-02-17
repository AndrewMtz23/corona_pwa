'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Music } from 'lucide-react';

interface Band {
  id: string;
  name: string;
  genre: string;
}

export default function ScheduleForm() {
  const [bands, setBands] = useState<Band[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    bandId: '',
    date: '',
    startTime: '',
    endTime: '',
    stage: ''
  });

  const stages = ['Escenario Principal', 'Escenario Corona', 'Escenario Indie', 'Escenario Electrónico'];

  useEffect(() => {
    fetchBands();
  }, []);

  const fetchBands = async () => {
    try {
      const res = await fetch('/api/bands');
      const data = await res.json();
      setBands(data);
    } catch (err) {
      console.error('Error fetching bands:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Combinar fecha y hora
      const startDateTime = new Date(`${formData.date}T${formData.startTime}`);
      const endDateTime = new Date(`${formData.date}T${formData.endTime}`);

      const res = await fetch('/api/schedules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bandId: formData.bandId,
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          stage: formData.stage
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error al crear horario');
      }

      setSuccess('¡Horario creado exitosamente!');
      setFormData({
        bandId: '',
        date: '',
        startTime: '',
        endTime: '',
        stage: ''
      });

      // Recargar la página para ver los cambios
      setTimeout(() => {
        window.location.reload();
      }, 1500);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 rounded-lg p-6 border border-yellow-500/20">
      <h2 className="text-2xl font-bold text-yellow-500 mb-6 flex items-center gap-2">
        <Calendar className="w-6 h-6" />
        Agregar Horario
      </h2>

      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500 text-green-500 p-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Banda */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <Music className="w-4 h-4" />
            Banda
          </label>
          <select
            value={formData.bandId}
            onChange={(e) => setFormData({ ...formData, bandId: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
            required
          >
            <option value="">Selecciona una banda</option>
            {bands.map(band => (
              <option key={band.id} value={band.id}>
                {band.name} - {band.genre}
              </option>
            ))}
          </select>
        </div>

        {/* Escenario */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Escenario
          </label>
          <select
            value={formData.stage}
            onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
            required
          >
            <option value="">Selecciona un escenario</option>
            {stages.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>

        {/* Fecha */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Fecha
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
            required
          />
        </div>

        {/* Hora inicio y fin */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hora Inicio
            </label>
            <input
              type="time"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Hora Fin
            </label>
            <input
              type="time"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white focus:border-yellow-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Guardando...' : 'Crear Horario'}
        </button>
      </form>
    </div>
  );
}
