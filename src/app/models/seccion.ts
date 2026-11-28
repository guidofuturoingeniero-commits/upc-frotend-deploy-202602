import { Curso } from './curso';
import { Profesor } from './profesor';
import { Datacatalogo } from './datacatalogo';

export interface Seccion {
  idSeccion?: number;
  curso: Curso;
  profesor: Profesor;
  periodo: Datacatalogo;
  jornada: Datacatalogo;
  aula: string;
  estado: string;
}
