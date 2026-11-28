import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppSettings } from '../app.settings';
import { Seccion } from '../models/seccion';
import { SeccionReporte } from '../models/seccionReporte';

const baseUrl = AppSettings.API_ENDPOINT + '/secciones';

@Injectable({ providedIn: 'root' })
export class SeccionService {
  constructor(private http: HttpClient) {}

  listar(): Observable<Seccion[]> {
    return this.http.get<Seccion[]>(baseUrl);
  }

  registrar(seccion: Seccion): Observable<Seccion> {
    return this.http.post<Seccion>(baseUrl, seccion);
  }

  consulta(curso: number, periodo: number): Observable<Seccion[]> {
    const params = new HttpParams()
      .set('curso', curso)
      .set('periodo', periodo);
    return this.http.get<Seccion[]>(baseUrl + '/consulta', { params });
  }

  cantidadPorCurso(): Observable<SeccionReporte[]> {
    return this.http.get<SeccionReporte[]>(baseUrl + '/grafico/curso');
  }
}
