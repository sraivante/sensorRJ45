import api from './axiosConfig';

export const fetchSensors = async () => {
  const response = await api.get('/sensors');
  return response.data;
};

export const fetchSensorById = async (id) => {
  const response = await api.get(`/sensors/${id}`);
  return response.data;
};

export const createSensor = async (sensorData) => {
  const response = await api.post('/sensors', sensorData);
  return response.data;
};

export const updateSensor = async (id, sensorData) => {
  const response = await api.put(`/sensors/${id}`, sensorData);
  return response.data;
};

export const deleteSensor = async (id) => {
  await api.delete(`/sensors/${id}`);
};

export const updateSensorStatus = async (id, status) => {
  const response = await api.patch(`/sensors/${id}/status?status=${status}`);
  return response.data;
};
