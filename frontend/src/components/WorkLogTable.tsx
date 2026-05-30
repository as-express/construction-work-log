import type { WorkLog } from '../types';

interface Props {
  logs: WorkLog[];
  onEdit: (log: WorkLog) => void;
  onDelete: (id: number) => void;
}

function formatDate(d: string) {
  const [y, m, day] = d.split('-');
  return `${day}.${m}.${y}`;
}

export function WorkLogTable({ logs, onEdit, onDelete }: Props) {
  if (logs.length === 0) {
    return (
      <div className="text-center text-gray-400 py-16 text-sm">
        Записей нет. Добавьте первую запись.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Дата</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Вид работ</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Объём</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600">Исполнитель</th>
            <th className="px-4 py-3 text-right font-semibold text-gray-600">Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {logs.map((log) => (
            <tr key={log.id} className="hover:bg-gray-50 transition">
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {formatDate(log.date)}
              </td>
              <td className="px-4 py-3 text-gray-700">{log.workType?.name ?? '—'}</td>
              <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                {Number(log.volume)} {log.unit}
              </td>
              <td className="px-4 py-3 text-gray-700">{log.executor}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  onClick={() => onEdit(log)}
                  className="text-blue-600 hover:text-blue-800 font-medium transition"
                >
                  Изменить
                </button>
                <button
                  onClick={() => onDelete(log.id)}
                  className="text-red-500 hover:text-red-700 font-medium transition"
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
