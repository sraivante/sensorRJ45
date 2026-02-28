import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { formatTimestamp } from '../../utils/dateFormatter';

const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b', '#8b5cf6', '#06b6d4'];

export default function SensorChart({ sensor, data, colorIndex = 0 }) {
  const formattedData = data.map((reading) => ({
    time: formatTimestamp(reading.timestamp),
    value: reading.value,
  }));

  const unit = sensor.sensorType?.unit || '';
  const color = COLORS[colorIndex % COLORS.length];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-800">{sensor.name}</h3>
          <p className="text-sm text-slate-500">Real-time ({unit})</p>
        </div>
        {formattedData.length > 0 && (
          <span className="text-2xl font-bold text-slate-900">
            {formattedData[formattedData.length - 1].value?.toFixed(1)}
            <span className="text-sm font-normal text-slate-500 ml-1">{unit}</span>
          </span>
        )}
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
          />
          <YAxis
            domain={[
              sensor.sensorType?.minValue ?? 'auto',
              sensor.sensorType?.maxValue ?? 'auto',
            ]}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '13px',
            }}
            formatter={(value) => [`${value.toFixed(2)} ${unit}`, sensor.name]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
          {sensor.sensorType?.maxValue && (
            <ReferenceLine
              y={sensor.sensorType.maxValue}
              stroke="#ef4444"
              strokeDasharray="5 5"
              label={{ value: 'Max', fill: '#ef4444', fontSize: 11 }}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
