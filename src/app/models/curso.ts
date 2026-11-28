import { Datacatalogo } from './datacatalogo';

export interface Curso {
  idCurso: number;
  codigoCurso: string;
  nombre: string;
  creditos: number;
  estado: string;
  nivel: Datacatalogo;
  areaCurso: Datacatalogo;
}
