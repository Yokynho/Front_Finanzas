import { Injectable } from '@angular/core';
import { EntidadesFinancieras } from '../models/EntidadesFinancieras';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { environment } from '../../environments/environment';
const base_url = environment.base;


@Injectable({
  providedIn: 'root'
})
export class EntidadesfinancierasService {
  private url = `${base_url}/entidades`;
  private listaCambio=new Subject<EntidadesFinancieras[]>();
  constructor(private http:HttpClient) { }

  list(){
      return this.http.get<EntidadesFinancieras[]>(this.url);
    }
  
    insert(ra:EntidadesFinancieras){
      return this.http.post(this.url,ra);
    }
  
    getList(){
      return this.listaCambio.asObservable();
    }
  
    setList(listaNueva: EntidadesFinancieras[]){
      this.listaCambio.next(listaNueva);
    }
  
    delete(id: number) {
      return this.http.delete(`${this.url}/${id}`);
    }
  
    listId(id: number) {
      return this.http.get<EntidadesFinancieras>(`${this.url}/${id}`);
    }
  
    update(ra: EntidadesFinancieras) {
      return this.http.put(this.url,ra);
    }
}
