import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import { FilterBar } from './components/FilterBar';
import { WorkLogForm } from './components/WorkLogForm';
import { WorkLogTable } from './components/WorkLogTable';
import type { WorkLog, WorkLogPayload, WorkType } from './types';

export default function App() {
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [logs, setLogs] = useState<WorkLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sort, setSort] = useState<'ASC' | 'DESC'>('DESC');

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<WorkLog | null>(null);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getLogs({ dateFrom, dateTo, sort });
      setLogs(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }, [dateFrom, dateTo, sort]);

  useEffect(() => {
    api.getWorkTypes().then(setWorkTypes).catch(() => {});
  }, []);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  const handleSubmit = async (data: WorkLogPayload) => {
    if (editing) {
      await api.updateLog(editing.id, data);
    } else {
      await api.createLog(data);
    }
    await loadLogs();
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить запись?')) return;
    await api.deleteLog(id);
    await loadLogs();
  };

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (log: WorkLog) => {
    setEditing(log);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Журнал работ</h1>
            <p className="text-xs text-gray-400 mt-0.5">Строительный объект</p>
          </div>
          <button
            onClick={openCreate}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            + Добавить запись
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        <FilterBar
          dateFrom={dateFrom}
          dateTo={dateTo}
          sort={sort}
          onChange={({ dateFrom: df, dateTo: dt, sort: s }) => {
            setDateFrom(df);
            setDateTo(dt);
            setSort(s);
          }}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center text-gray-400 py-16 text-sm">Загрузка...</div>
        ) : (
          <WorkLogTable logs={logs} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </main>

      {showForm && (
        <WorkLogForm
          workTypes={workTypes}
          initial={editing}
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
