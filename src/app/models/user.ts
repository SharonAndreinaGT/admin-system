//para confirmar el tipo de dato que espera recibir
export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'user';
}
