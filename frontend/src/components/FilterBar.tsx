interface Props {
  dateFrom: string;
  dateTo: string;
  sort: 'ASC' | 'DESC';
  onChange: (f: { dateFrom: string; dateTo: string; sort: 'ASC' | 'DESC' }) => void;
}

export function FilterBar({ dateFrom, dateTo, sort, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 items-end">
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Дата с</label>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => onChange({ dateFrom: e.target.value, dateTo, sort })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Дата по</label>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => onChange({ dateFrom, dateTo: e.target.value, sort })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Сортировка</label>
        <select
          value={sort}
          onChange={(e) => onChange({ dateFrom, dateTo, sort: e.target.value as 'ASC' | 'DESC' })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="DESC">Сначала новые</option>
          <option value="ASC">Сначала старые</option>
        </select>
      </div>
      {(dateFrom || dateTo) && (
        <button
          onClick={() => onChange({ dateFrom: '', dateTo: '', sort })}
          className="text-sm text-gray-500 hover:text-gray-700 underline pb-2"
        >
          Сбросить
        </button>
      )}
    </div>
  );
}
