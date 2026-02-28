import { useState, useEffect } from 'react';
import { fetchSensors, createSensor, updateSensor, deleteSensor, updateSensorStatus } from '../../api/sensorApi';
import { fetchSensorTypes } from '../../api/sensorTypeApi';
import SensorList from './SensorList';
import SensorForm from './SensorForm';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorBanner from '../common/ErrorBanner';
import { Plus } from 'lucide-react';

export default function SensorConfigPage() {
  const [sensors, setSensors] = useState([]);
  const [sensorTypes, setSensorTypes] = useState([]);
  const [editingSensor, setEditingSensor] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [sensorsData, typesData] = await Promise.all([
        fetchSensors(),
        fetchSensorTypes(),
      ]);
      setSensors(sensorsData);
      setSensorTypes(typesData);
    } catch (err) {
      setError('Failed to load data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (sensorData) => {
    try {
      if (editingSensor) {
        await updateSensor(editingSensor.id, sensorData);
      } else {
        await createSensor(sensorData);
      }
      setShowForm(false);
      setEditingSensor(null);
      await loadData();
    } catch (err) {
      setError('Failed to save sensor: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this sensor?')) return;
    try {
      await deleteSensor(id);
      await loadData();
    } catch (err) {
      setError('Failed to delete sensor');
    }
  };

  const handleToggleStatus = async (id, status) => {
    try {
      await updateSensorStatus(id, status);
      await loadData();
    } catch (err) {
      setError('Failed to update sensor status');
    }
  };

  if (loading) return <LoadingSpinner message="Loading sensors..." />;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Sensor Configuration</h2>
          <p className="text-slate-500">Manage your Modbus sensors</p>
        </div>
        <button
          onClick={() => { setEditingSensor(null); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          Add Sensor
        </button>
      </div>

      {error && <div className="mb-4"><ErrorBanner message={error} /></div>}

      <SensorList
        sensors={sensors}
        onEdit={(s) => { setEditingSensor(s); setShowForm(true); }}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />

      {showForm && (
        <SensorForm
          sensor={editingSensor}
          sensorTypes={sensorTypes}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingSensor(null); }}
        />
      )}
    </div>
  );
}
