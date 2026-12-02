import axiosClient from './client';

axiosClient.interceptors.request.use(
  (config) => {
    //Check localStorage
    //Check url là /public
    //Kèm header X-Session-Token
    return config;
  },
  (error) => Promise.reject(error instanceof Error ? error : new Error('Failed to initiate network request!')),
);

axiosClient.interceptors.response.use();
