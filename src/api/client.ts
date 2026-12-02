import { ENV } from '@/configs/env';
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: ENV.SERVER_API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;
