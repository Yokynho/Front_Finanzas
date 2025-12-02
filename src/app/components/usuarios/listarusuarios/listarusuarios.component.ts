import { Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';
import { Usuarios } from '../../../models/Usuarios';
import { UsuariosService } from '../../../services/usuarios.service';
import {MatDividerModule} from '@angular/material/divider';
import { CreaeditausuarioComponent } from '../creaeditausuario/creaeditausuario.component';

@Component({
  selector: 'app-listarusuarios',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, RouterModule, CommonModule, RouterLink,   MatDividerModule, CreaeditausuarioComponent],
  templateUrl: './listarusuarios.component.html',
  styleUrl: './listarusuarios.component.css'
})
export class ListarusuariosComponent implements OnInit{
  role: string = '';
  dataSource: MatTableDataSource<Usuarios> = new MatTableDataSource();
  displayedColumns: string[] = [
    'c1',
    'c2',
    'c3',
    'c4',
    'c5',
    'c6',
  ];
  username:string=''
  id:any
  isModalOpen = false;

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
  

  constructor(private uS: UsuariosService,
    private snackBar: MatSnackBar,
    private loginService: LoginService
  ) {}
  ngOnInit(): void {
    this.role=this.loginService.showRole();
    this.username=this.loginService.showUsername();
    this.id=this.uS.obtenerIdPorUsername(this.username);

    if (this.isAdmin()) {
      this.uS.list().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
      if (this.dataSource.data.length === 0) {
        this.mostrarMensajeSinDatos();
      }
    });
    }else{
      this.uS.listByUsername(this.username).subscribe((data) => {
        this.dataSource = new MatTableDataSource(data);
        if (this.dataSource.data.length === 0) {
          this.mostrarMensajeSinDatos();
        }
      });
    }


    this.uS.getList().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
    });

    if(this.isAdmin()){
      this.displayedColumns.push('accion01');
    }
    if(this.isUsuario() || this.isAdmin()){
      this.displayedColumns.push('accion02');
    }
  }
  mostrarMensajeSinDatos() {
    this.snackBar.open('No hay datos agregados...', 'Cerrar', {
      duration: 3000, // Duración en milisegundos
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }
  eliminar(id:number){
    this.uS.delete(id).subscribe((data)=>{
      this.uS.list().subscribe((data)=>{
        this.uS.setList(data);
      })
    })
  }

  isUsuario(){
    return this.role === 'USUARIO';
  }
  isAdmin(){
    return this.role === 'ADMIN';
  }
}
