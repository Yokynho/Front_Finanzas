import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IndicadoresFinancieros } from '../models/IndicadoresFinancieros';
const base_url = environment.base;

@Injectable({
  providedIn: 'root'
})
export class IndicadoresfinancierosService {
  private url = `${base_url}/indicadores`;
  private listaCambio=new Subject<IndicadoresFinancieros[]>();
  constructor(private http:HttpClient) { }
  list(){
    return this.http.get<IndicadoresFinancieros[]>(this.url);
  }

  insert(ra:IndicadoresFinancieros){
    return this.http.post(this.url,ra);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: IndicadoresFinancieros[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<IndicadoresFinancieros>(`${this.url}/${id}`);
  }

  update(ra: IndicadoresFinancieros) {
    return this.http.put(this.url,ra);
  }
}
