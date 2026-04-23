import api from './api';

export const getNormas = async () => {
  try {
    const res = await api.get('/norma?_embed&per_page=100');
    return res.data;
  } catch (error) {
    console.error('Error al obtener normas:', error);
    return [];
  }
};