import { useState, useEffect } from 'react';
import { fetchSensors } from '../api/sensorApi';
import { fetchReadingHistory } from '../api/readingApi';
import SensorChart from '../components/dashboard/SensorChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toISOString } from '../utils/dateFormatter';

export default function HistoryPage() {
  const [sensors, setSensors] = useState([]);
  const [selectedSensorId, setSelectedSensorId] = useState('');
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sensorsLoading, setSensorsLoading] = useState(true);

  // Default: last 1 hour
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
  const [fromDate, setFromDate] = useState(toISOString(oneHourAgo));
  const [toDate, setToDate] = useState(toISOString(now));

  useEffect(() => {
    fetchSensors()
      .then((data) => {
        setSensors(data);
        if (data.length > 0) setSelectedSensorId(data[0].id.toString());
      })
      .finally(() => setSensorsLoading(false));
  }, []);

  const handleSearch = async () => {
    if (!selectedSensorId) return;
    setLoading(true);
    try {
      const data = await fetchReadingHistory(selectedSensorId, fromDate, toDate);
      setChartData(data);
    } catch (err) {
      console.error('Failed to fetch history:', err);
      setChartData([]);
    } finally {
      setLoading(false);
    }
  };

  const selectedSensor = sensors.find((s) => s.id.toString() === selectedSensorId);

  if (sensorsLoading) return <LoadingSpinner message="Loading sensors..." />;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Historical Data</h2>
        <p className="text-slate-500">View sensor readings over time</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Sensor</label>
            <select
              value={selectedSensorId}
              onChange={(e) => setSelectedSensorId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {sensors.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">From</label>
            <input
              type="datetime-local"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">To</label>
            <input
              type="datetime-local"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Chart */}
      {loading ? (
        <LoadingSpinner message="Fetching historical data..." />
      ) : selectedSensor && chartData.length > 0 ? (
        <SensorChart sensor={selectedSensor} data={chartData} />
      ) : chartData.length === 0 && selectedSensor ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <p className="text-slate-500">No data found for the selected time range.</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting the date range or click Search.</p>
        </div>
      ) : null}
    </div>
  );
}
