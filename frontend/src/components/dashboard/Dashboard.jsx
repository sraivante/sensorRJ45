import { useState, useEffect } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';
import { fetchSensors } from '../../api/sensorApi';
import { fetchRecentReadings, fetchModbusStatus } from '../../api/readingApi';
import SensorChart from './SensorChart';
import SensorCard from './SensorCard';
import StatusIndicator from './StatusIndicator';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorBanner from '../common/ErrorBanner';

export default function Dashboard() {
  const [sensors, setSensors] = useState([]);
  const [chartData, setChartData] = useState({});
  const [modbusStatus, setModbusStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const sensorIds = sensors.map((s) => s.id);
  const { latestReadings, connected } = useWebSocket(sensorIds);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [sensorsData, status] = await Promise.all([
        fetchSensors(),
        fetchModbusStatus().catch(() => null),
      ]);
      setSensors(sensorsData);
      setModbusStatus(status);

      // Load initial chart data for each sensor
      const chartPromises = sensorsData.map((sensor) =>
        fetchRecentReadings(sensor.id, 50)
          .then((readings) => ({ sensorId: sensor.id, readings }))
          .catch(() => ({ sensorId: sensor.id, readings: [] }))
      );
      const results = await Promise.all(chartPromises);
      const initialChartData = {};
      results.forEach(({ sensorId, readings }) => {
        initialChartData[sensorId] = readings;
      });
      setChartData(initialChartData);
    } catch (err) {
      setError('Failed to load sensor data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Append WebSocket readings to chart data
  useEffect(() => {
    Object.entries(latestReadings).forEach(([sensorId, reading]) => {
      setChartData((prev) => {
        const existing = prev[sensorId] || [];
        const updated = [...existing, reading].slice(-100);
        return { ...prev, [sensorId]: updated };
      });
    });
  }, [latestReadings]);

  if (loading) return <LoadingSpinner message="Loading sensors..." />;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
          <p className="text-slate-500">Real-time sensor monitoring</p>
        </div>
        <div className="flex items-center gap-4">
          <StatusIndicator connected={connected} />
          {modbusStatus && (
            <span className="text-xs text-slate-400">
              Modbus: {modbusStatus.host}:{modbusStatus.port}
            </span>
          )}
        </div>
      </div>

      {error && <ErrorBanner message={error} onRetry={loadData} />}

      {sensors.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm">
          <p className="text-slate-500 text-lg">No sensors configured</p>
          <p className="text-slate-400 mt-2">
            Go to the Sensors page to add your first sensor.
          </p>
        </div>
      ) : (
        <>
          {/* Sensor Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {sensors.map((sensor) => (
              <SensorCard
                key={sensor.id}
                sensor={sensor}
                latestReading={latestReadings[sensor.id]}
              />
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sensors.map((sensor, index) => (
              <SensorChart
                key={sensor.id}
                sensor={sensor}
                data={chartData[sensor.id] || []}
                colorIndex={index}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
