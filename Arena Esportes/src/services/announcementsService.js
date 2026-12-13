import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const getAnnouncements = async () => {
  const response = await api.get('/posts?_limit=6');

  return response.data;
};
