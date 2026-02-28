import api from './axiosConfig';

export const fetchRecentReadings = async (sensorId, limit = 100) => {
  const response = await api.get(`/readings/${sensorId}?limit=${limit}`);
  return response.data;
};

export const fetchReadingHistory = async (sensorId, from, to) => {
  const response = await api.get(`/readings/${sensorId}/history`, {
    params: { from, to },
  });
  return response.data;
};

export const fetchLatestReading = async (sensorId) => {
  const response = await api.get(`/readings/${sensorId}/latest`);
  return response.data;
};

export const fetchDashboardSummary = async () => {
  const response = await api.get('/dashboard/summary');
  return response.data;
};

export const fetchModbusStatus = async () => {
  const response = await api.get('/dashboard/modbus-status');
  return response.data;
};
