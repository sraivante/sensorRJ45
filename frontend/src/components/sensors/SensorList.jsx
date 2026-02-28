import { Pencil, Trash2, Power, PowerOff } from 'lucide-react';

export default function SensorList({ sensors, onEdit, onDelete, onToggleStatus }) {
  if (sensors.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <p className="text-slate-500">No sensors configured yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Modbus Address</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Data Type</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Location</th>
            <th className="text-right px-6 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sensors.map((sensor) => (
            <tr key={sensor.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 font-medium text-slate-800">{sensor.name}</td>
              <td className="px-6 py-4 text-slate-600">{sensor.sensorType?.displayName}</td>
              <td className="px-6 py-4 text-slate-600 font-mono text-sm">
                Unit {sensor.modbusUnitId} / Reg {sensor.modbusRegisterAddress}
              </td>
              <td className="px-6 py-4 text-slate-600">{sensor.dataType}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  sensor.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                  sensor.status === 'ERROR' ? 'bg-red-100 text-red-700' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {sensor.status}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-500 text-sm">{sensor.location || '-'}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onToggleStatus(sensor.id, sensor.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE')}
                    className="p-1.5 rounded-md hover:bg-slate-100 transition"
                    title={sensor.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                  >
                    {sensor.status === 'ACTIVE' ? (
                      <PowerOff className="w-4 h-4 text-orange-500" />
                    ) : (
                      <Power className="w-4 h-4 text-green-500" />
                    )}
                  </button>
                  <button
                    onClick={() => onEdit(sensor)}
                    className="p-1.5 rounded-md hover:bg-slate-100 transition"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4 text-blue-500" />
                  </button>
                  <button
                    onClick={() => onDelete(sensor.id)}
                    className="p-1.5 rounded-md hover:bg-red-50 transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
