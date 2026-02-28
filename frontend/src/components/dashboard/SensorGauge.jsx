import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function SensorGauge({ sensor, value }) {
  const min = sensor.sensorType?.minValue ?? 0;
  const max = sensor.sensorType?.maxValue ?? 100;
  const unit = sensor.sensorType?.unit || '';

  const percentage = value != null
    ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
    : 0;

  const gaugeData = [
    { value: percentage },
    { value: 100 - percentage },
  ];

  const color = getColor(percentage);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-24 overflow-hidden">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={gaugeData}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius="70%"
              outerRadius="100%"
              paddingAngle={0}
              dataKey="value"
              isAnimationActive={false}
            >
              <Cell fill={color} />
              <Cell fill="#e2e8f0" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center -mt-2">
        <span className="text-2xl font-bold text-slate-900">
          {value != null ? value.toFixed(1) : '--'}
        </span>
        <span className="text-sm text-slate-500 ml-1">{unit}</span>
      </div>
    </div>
  );
}

function getColor(pct) {
  if (pct < 30) return '#22c55e';
  if (pct < 70) return '#f59e0b';
  return '#ef4444';
}
