import { Injectable } from '@angular/core';
import { Bonos } from '../models/Bonos';
import { environment } from '../../environments/environment';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
const base_url = environment.base;

@Injectable({
  providedIn: 'root'
})
export class BonosService {
  private url = `${base_url}/bonos`;
  private listaCambio=new Subject<Bonos[]>();
  constructor(private http:HttpClient) { }
  list(){
    return this.http.get<Bonos[]>(this.url);
  }

  insert(ra:Bonos){
    return this.http.post(this.url,ra);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: Bonos[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<Bonos>(`${this.url}/${id}`);
  }

  update(ra: Bonos) {
    return this.http.put(this.url,ra);
  }
}
