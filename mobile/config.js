import { Platform } from 'react-native';

// No navegador do computador, localhost aponta para o Apache.
// No celular, localhost seria o proprio aparelho. Por isso o app usa o IP da rede.
const computador = 'http://localhost';
const celular = 'http://192.168.18.3';

export const API_BASE = Platform.OS === 'web' ? computador : celular;
export const API_URL = `${API_BASE}/api/personagens`;
