'use client';

import { useState, useEffect } from 'react';
import { Music, MapPin, Clock, Calendar } from 'lucide-react';

interface SimplifiedSchedule {
  id: string;
  bandName: string;
  genre: string;
  time: string;
  duration: string;
  stage: string;
  date: string;
  startTime: string;
  endTime: string;
}

export default function ScheduleList() {
  const [schedules, setSchedules] = useState<SimplifiedSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStage, setSelectedStage] = useState<string>('all');
  
  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await fetch('/api/schedules');
      const data = await res.json();
      setSchedules(data);
    } catch (err) {
      console.error('Error fetching schedules:', err);
    } finally {
      setLoading(false);
    }
  };

  // Obtener lista única de escenarios
  const stages = ['all', ...new Set(schedules.map(s => s.stage))];

  // Filtrar horarios por escenario
  const filteredSchedules = selectedStage === 'all' 
    ? schedules 
    : schedules.filter(s => s.stage === selectedStage);

  // Agrupar por escenario para mejor visualización
  const groupedByStage = filteredSchedules.reduce((acc, schedule) => {
    if (!acc[schedule.stage]) {
      acc[schedule.stage] = [];
    }
    acc[schedule.stage].push(schedule);
    return acc;
  }, {} as Record<string, SimplifiedSchedule[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="bg-zinc-900 rounded-lg p-4 border border-yellow-500/20">
        <div className="flex flex-wrap gap-2">
          {stages.map(stage => (
            <button
              key={stage}
              onClick={() => setSelectedStage(stage)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                selectedStage === stage
                  ? 'bg-yellow-500 text-black'
                  : 'bg-zinc-800 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              {stage === 'all' ? '🎪 Todos' : stage}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de horarios */}
      {filteredSchedules.length === 0 ? (
        <div className="bg-zinc-900 rounded-lg p-8 text-center border border-yellow-500/20">
          <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No hay horarios programados aún</p>
        </div>
      ) : selectedStage === 'all' ? (
        // Vista agrupada por escenario
        Object.entries(groupedByStage).map(([stage, stageSchedules]) => (
          <div key={stage} className="space-y-3">
            <h3 className="text-xl font-bold text-yellow-500 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              {stage}
            </h3>
            <div className="grid gap-3">
              {stageSchedules.map(schedule => (
                <ScheduleCard key={schedule.id} schedule={schedule} />
              ))}
            </div>
          </div>
        ))
      ) : (
        // Vista simple filtrada
        <div className="grid gap-3">
          {filteredSchedules.map(schedule => (
            <ScheduleCard key={schedule.id} schedule={schedule} />
          ))}
        </div>
      )}
    </div>
  );
}

function ScheduleCard({ schedule }: { schedule: SimplifiedSchedule }) {
  const now = new Date();
  const startTime = new Date(schedule.startTime);
  const endTime = new Date(schedule.endTime);
  
  const isLive = now >= startTime && now <= endTime;
  const isUpcoming = now < startTime && (startTime.getTime() - now.getTime()) < 2 * 60 * 60 * 1000; // Próximas 2 horas

  return (
    <div className={`bg-zinc-900 rounded-lg p-4 border transition hover:border-yellow-500/50 ${
      isLive 
        ? 'border-red-500 shadow-lg shadow-red-500/20' 
        : isUpcoming 
        ? 'border-yellow-500/50' 
        : 'border-zinc-800'
    }`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Badge de estado */}
          {isLive && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full mb-2">
              <span className="animate-pulse">🔴</span> EN VIVO
            </span>
          )}
          {isUpcoming && !isLive && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full mb-2">
              ⚡ PRÓXIMAMENTE
            </span>
          )}

          {/* Nombre de banda */}
          <h4 className="text-xl font-bold text-white mb-1">{schedule.bandName}</h4>
          
          {/* Género */}
          <p className="text-sm text-gray-400 mb-3">{schedule.genre}</p>

          {/* Info de horario */}
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="w-4 h-4 text-yellow-500" />
              <span>{schedule.time}</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400">{schedule.duration}</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4 text-yellow-500" />
              <span>{schedule.stage}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Calendar className="w-4 h-4 text-yellow-500" />
              <span>{schedule.date}</span>
            </div>
          </div>
        </div>

        {/* Icono de música */}
        <div className={`p-3 rounded-full ${
          isLive ? 'bg-red-500/20' : 'bg-yellow-500/20'
        }`}>
          <Music className={`w-6 h-6 ${
            isLive ? 'text-red-500' : 'text-yellow-500'
          }`} />
        </div>
      </div>
    </div>
  );
}
