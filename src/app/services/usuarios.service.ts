import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Usuarios } from '../models/Usuarios';
import { Observable, Subject } from 'rxjs';
const base_url = environment.base;
@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private url = `${base_url}/usuarios`;
  private listaCambio=new Subject<Usuarios[]>();
  constructor(private http:HttpClient) { }
  list(){
    return this.http.get<Usuarios[]>(this.url);
  }

  insert(us:Usuarios){
    return this.http.post(this.url,us);
  }

  getList(){
    return this.listaCambio.asObservable();
  }

  setList(listaNueva: Usuarios[]){
    this.listaCambio.next(listaNueva);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  listId(id: number) {
    return this.http.get<Usuarios>(`${this.url}/${id}`);
  }

  update(us: Usuarios) {
    return this.http.put(this.url,us);
  }
  login(husername: string, hpassword: string): Observable<any> {
    //return this.http.post('http://localhost:8080/usuarios/login', { husername, hpassword });
      return this.http.post(`${base_url}/login`, { husername, hpassword });

  }

  obtenerIdPorUsername(username: string): Observable<number> {
    return this.http.get<number>(`http://localhost:8080/usuarios/obtenerid?username=${username}`);
  }
  listByUsername(username: string): Observable<Usuarios[]> {
    const params = new HttpParams().set('username', username);
    return this.http.get<Usuarios[]>(`${this.url}/misusuarios`, { params });
  }

  getTotalUsuario(): Observable<number> {
  return this.http.get<number>(`${this.url}/totalusuarios`);
  }
}
