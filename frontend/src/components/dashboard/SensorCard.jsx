import { Thermometer, Gauge, Activity } from 'lucide-react';

const iconMap = {
  thermometer: Thermometer,
  gauge: Gauge,
};

function getStatusColor(status) {
  switch (status) {
    case 'ACTIVE': return 'text-green-500';
    case 'ERROR': return 'text-red-500';
    case 'INACTIVE': return 'text-slate-400';
    default: return 'text-slate-400';
  }
}

export default function SensorCard({ sensor, latestReading }) {
  const IconComponent = iconMap[sensor.sensorType?.iconName] || Activity;
  const value = latestReading?.value;
  const unit = sensor.sensorType?.unit || '';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
            <IconComponent className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{sensor.name}</h3>
            <p className="text-sm text-slate-500">{sensor.sensorType?.displayName}</p>
          </div>
        </div>
        <span className={`text-xs font-medium ${getStatusColor(sensor.status)}`}>
          {sensor.status}
        </span>
      </div>

      <div className="mt-4">
        <div className="text-3xl font-bold text-slate-900">
          {value != null ? value.toFixed(1) : '--'}
          <span className="text-lg font-normal text-slate-500 ml-1">{unit}</span>
        </div>
        {sensor.location && (
          <p className="text-xs text-slate-400 mt-1">{sensor.location}</p>
        )}
      </div>

      {sensor.sensorType?.minValue != null && sensor.sensorType?.maxValue != null && value != null && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>{sensor.sensorType.minValue}{unit}</span>
            <span>{sensor.sensorType.maxValue}{unit}</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${Math.max(0, Math.min(100,
                  ((value - sensor.sensorType.minValue) /
                    (sensor.sensorType.maxValue - sensor.sensorType.minValue)) * 100
                ))}%`,
                backgroundColor: getBarColor(value, sensor.sensorType),
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function getBarColor(value, sensorType) {
  if (!sensorType.minValue || !sensorType.maxValue) return '#3b82f6';
  const pct = ((value - sensorType.minValue) / (sensorType.maxValue - sensorType.minValue)) * 100;
  if (pct < 30) return '#22c55e';
  if (pct < 70) return '#f59e0b';
  return '#ef4444';
}
