import { Injectable } from '@angular/core';
import { Inmuebles } from '../models/Inmuebles';
import { environment } from '../../environments/environment';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
const base_url = environment.base;

@Injectable({
  providedIn: 'root'
})
export class InmueblesService {
  private url = `${base_url}/inmuebles`;
  private listaCambio=new Subject<Inmuebles[]>();
  constructor(private http:HttpClient) { }

  list(){
    return this.http.get<Inmuebles[]>(this.url);
  }

  insert(ra:Inmuebles){
    return this.http.post(this.url,ra);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: Inmuebles[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<Inmuebles>(`${this.url}/${id}`);
  }

  update(ra: Inmuebles) {
    return this.http.put(this.url,ra);
  }
  getPrecioPromedio(): Observable<number> {
  return this.http.get<number>(`${this.url}/precioprom`);
  }
}
