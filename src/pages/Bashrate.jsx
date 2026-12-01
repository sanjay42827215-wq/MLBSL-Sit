import React, { useState, useMemo } from 'react';
import baseRatesData from '../constants/baseRatesData.js'

export default function BaseRateDashboard() {
  const [selectedFY, setSelectedFY] = useState('ALL');
  const [viewMode, setViewMode] = useState('grid');
  const [columns, setColumns] = useState(3);
  const [onlyAverages, setOnlyAverages] = useState(false);

  // Extract unique Fiscal Years
  const fiscalYears = useMemo(() => {
    return ['ALL', ...new Set(baseRatesData.map(item => item.fy))];
  }, []);

  // Filter dataset
  const filteredData = useMemo(() => {
    return baseRatesData.filter(item => {
      const matchFY = selectedFY === 'ALL' || item.fy === selectedFY;
      const matchAvg = onlyAverages ? item.isAvg : true;
      return matchFY && matchAvg;
    });
  }, [selectedFY, onlyAverages]);

  return (
    <div className="p-20 max-w-7xl mx-auto font-sans bg-slate-50 min-h-screen text-slate-800">
      {/* Header */}
      <header className="mb-6 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-blue-900">Historical Base Rate Directory</h1>
        <p className="text-sm text-slate-600 mt-1">Financial Interest Base Rates Tracker (FY 2079/080 - FY 2083/084)</p>
      </header>

      {/* Control Panel */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold text-slate-700">Fiscal Year:</label>
          <select
            value={selectedFY}
            onChange={(e) => setSelectedFY(e.target.value)}
            className="p-2 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500"
          >
            {fiscalYears.map(fy => (
              <option key={fy} value={fy}>{fy}</option>
            ))}
          </select>

          <label className="flex items-center gap-2 text-sm font-medium ml-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyAverages}
              onChange={(e) => setOnlyAverages(e.target.checked)}
              className="accent-blue-600 rounded cursor-pointer"
            />
            Show Averages Only
          </label>
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <button
            onClick={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 text-xs font-bold transition-colors"
          >
            Switch to {viewMode === 'grid' ? 'Table View' : 'Grid View'}
          </button>

          {viewMode === 'grid' && (
            <label className="flex items-center gap-2">
              Columns:
              <select
                value={columns}
                onChange={(e) => setColumns(Number(e.target.value))}
                className="p-1 border rounded bg-white"
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
              </select>
            </label>
          )}
        </div>
      </div>

      {/* View Rendering */}
      {viewMode === 'grid' ? (
        <div
          className="grid gap-4 transition-all duration-300"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {filteredData.map((item, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all shadow-sm ${
                item.isAvg
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-white border-slate-200 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                  {item.fy}
                </span>
                {item.isAvg && (
                  <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded bg-amber-200 text-amber-800">
                    Quarterly Avg
                  </span>
                )}
              </div>
              <h4 className="text-sm font-medium text-slate-700">{item.month}</h4>
              <p className="text-2xl font-extrabold text-blue-950 mt-2">{item.rate}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-100 border-b text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="p-3">Fiscal Year</th>
                <th className="p-3">Month / Period</th>
                <th className="p-3">Base Rate (%)</th>
                <th className="p-3">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredData.map((item, idx) => (
                <tr key={idx} className={item.isAvg ? 'bg-amber-50/60 font-semibold' : 'hover:bg-slate-50'}>
                  <td className="p-3">{item.fy}</td>
                  <td className="p-3">{item.month}</td>
                  <td className="p-3 font-extrabold text-blue-900">{item.rate}</td>
                  <td className="p-3 text-xs">
                    {item.isAvg ? 'Quarterly Average' : 'Monthly Rate'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}