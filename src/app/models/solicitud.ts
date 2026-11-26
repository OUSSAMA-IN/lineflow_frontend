export interface Usuario {
  _id: string;
  nombre: string;
  apellido: string;
  email?: string;
  role?: string;
  pendientes?: number;
}

export interface Solicitud {
  _id: string;
  cliente: {
    nombre: string;
    apellido: string;
    dni: string;
    email: string;
    telefono: string;
    direccion: string;
  };
  servicio: {
    fibra: string;
    extras: string[];
  };
  pago: {
    titular: string;
    iban: string;
  };
  estado: string;
  comercial: Usuario;
  tecnico: Usuario | null;
  historial: {
    estado: string;
    usuario: Usuario;
    fecha: string;
  }[];
}