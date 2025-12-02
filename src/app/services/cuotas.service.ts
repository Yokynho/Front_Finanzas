import { Injectable } from '@angular/core';
import { Cuotas } from '../models/Cuotas';
import { environment } from '../../environments/environment';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
const base_url = environment.base;

@Injectable({
  providedIn: 'root'
})
export class CuotasService {
  private url = `${base_url}/cuotas`;
  private listaCambio=new Subject<Cuotas[]>();
  constructor(private http:HttpClient) { }
  list(){
    return this.http.get<Cuotas[]>(this.url);
  }

  insert(ra:Cuotas){
    return this.http.post(this.url,ra);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: Cuotas[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<Cuotas>(`${this.url}/${id}`);
  }

  update(ra: Cuotas) {
    return this.http.put(this.url,ra);
  }

  generarTablaAmortizacion(
    monto_financiar: number,
    cuota_inicial: number,
    valor_taza: number,
    plazo: number,
    tipo_periodo_gracia: string,
    periodo_gracia: number,
    nombre_entidad: string,
    aplicaBonoIntegrador: boolean,
    viviendaSostenible: boolean,
    aplicaBonoTP: boolean,
    tipoVivienda: string
  ): Observable<Cuotas[]> {

    const params = new HttpParams()
      .set("monto_financiar", monto_financiar)
      .set("cuota_inicial", cuota_inicial)
      .set("valor_taza", valor_taza)
      .set("plazo", plazo)
      .set("tipo_periodo_gracia", tipo_periodo_gracia)
      .set("periodo_gracia", periodo_gracia)
      .set("nombre_entidad", nombre_entidad)
      .set("aplicaBonoIntegrador", aplicaBonoIntegrador)
      .set("viviendaSostenible", viviendaSostenible)
      .set("aplicaBonoTP", aplicaBonoTP)
      .set("tipoVivienda", tipoVivienda);

    return this.http.get<Cuotas[]>(`${this.url}/tabla`, { params });
  }
}
