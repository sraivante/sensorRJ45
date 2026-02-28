import api from './axiosConfig';

export const fetchSensorTypes = async () => {
  const response = await api.get('/sensor-types');
  return response.data;
};

export const createSensorType = async (typeData) => {
  const response = await api.post('/sensor-types', typeData);
  return response.data;
};
