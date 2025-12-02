import { Injectable } from '@angular/core';
import { Creditos } from '../models/Creditos';
import { environment } from '../../environments/environment';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
const base_url = environment.base;

@Injectable({
  providedIn: 'root'
})
export class CreditosService {
  private url = `${base_url}/creditos`;
  private listaCambio=new Subject<Creditos[]>();
  constructor(private http:HttpClient) { }
  list(){
    return this.http.get<Creditos[]>(this.url);
  }

  insert(ra:Creditos){
    return this.http.post(this.url,ra);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: Creditos[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<Creditos>(`${this.url}/${id}`);
  }

  update(ra: Creditos) {
    return this.http.put(this.url,ra);
  }


  listByUsername(username: string): Observable<Creditos[]> {
    const params = new HttpParams().set('username', username);
    return this.http.get<Creditos[]>(`${this.url}/miscreditos`, { params });
  }
}
