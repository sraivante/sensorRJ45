import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const DATA_TYPES = ['INT16', 'UINT16', 'INT32', 'FLOAT'];

export default function SensorForm({ sensor, sensorTypes, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    sensorTypeId: '',
    modbusUnitId: 1,
    modbusRegisterAddress: 0,
    dataType: 'FLOAT',
    scaleFactor: 1.0,
    offsetValue: 0.0,
    location: '',
  });

  useEffect(() => {
    if (sensor) {
      setForm({
        name: sensor.name,
        sensorTypeId: sensor.sensorType?.id || '',
        modbusUnitId: sensor.modbusUnitId,
        modbusRegisterAddress: sensor.modbusRegisterAddress,
        dataType: sensor.dataType,
        scaleFactor: sensor.scaleFactor,
        offsetValue: sensor.offsetValue,
        location: sensor.location || '',
      });
    }
  }, [sensor]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      sensorTypeId: parseInt(form.sensorTypeId, 10),
      modbusUnitId: parseInt(form.modbusUnitId, 10),
      modbusRegisterAddress: parseInt(form.modbusRegisterAddress, 10),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-slate-800">
            {sensor ? 'Edit Sensor' : 'Add New Sensor'}
          </h3>
          <button onClick={onCancel} className="p-1 hover:bg-slate-100 rounded">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g., Boiler Room Temperature"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Sensor Type</label>
            <select
              name="sensorTypeId"
              value={form.sensorTypeId}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Select type...</option>
              {sensorTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.displayName} ({type.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Modbus Unit ID</label>
              <input
                type="number"
                name="modbusUnitId"
                value={form.modbusUnitId}
                onChange={handleChange}
                required
                min={1}
                max={247}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Register Address</label>
              <input
                type="number"
                name="modbusRegisterAddress"
                value={form.modbusRegisterAddress}
                onChange={handleChange}
                required
                min={0}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Data Type</label>
            <select
              name="dataType"
              value={form.dataType}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              {DATA_TYPES.map((dt) => (
                <option key={dt} value={dt}>{dt}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Scale Factor</label>
              <input
                type="number"
                name="scaleFactor"
                value={form.scaleFactor}
                onChange={handleChange}
                step="0.001"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Offset</label>
              <input
                type="number"
                name="offsetValue"
                value={form.offsetValue}
                onChange={handleChange}
                step="0.01"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g., Building A, Floor 2"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {sensor ? 'Update' : 'Create'} Sensor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
