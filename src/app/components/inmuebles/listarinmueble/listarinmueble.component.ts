import { Component, OnInit } from '@angular/core';
import { CreaeditainmuebleComponent } from '../creaeditainmueble/creaeditainmueble.component';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { InmueblesService } from '../../../services/inmuebles.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';
import { Inmuebles } from '../../../models/Inmuebles';

@Component({
  selector: 'app-listarinmueble',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, RouterModule, CommonModule, RouterLink,   MatDividerModule, CreaeditainmuebleComponent, MatCardModule],
  templateUrl: './listarinmueble.component.html',
  styleUrl: './listarinmueble.component.css'
})
export class ListarinmuebleComponent implements OnInit {
  dataSource: MatTableDataSource<Inmuebles> = new MatTableDataSource();
  role: string = '';

  isModalOpen = false;

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  constructor(private iS: InmueblesService,
    private snackBar: MatSnackBar,
    private loginService: LoginService
  ) {}

  ngOnInit(): void {
    this.role=this.loginService.showRole();
    
    this.iS.list().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
      if (this.dataSource.data.length === 0) {
        this.mostrarMensajeSinDatos();
      }
    });
    this.iS.getList().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
    });
  }
  mostrarMensajeSinDatos() {
    this.snackBar.open('No hay datos agregados...', 'Cerrar', {
      duration: 3000, // Duración en milisegundos
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }
  eliminar(id:number){
    this.iS.delete(id).subscribe((data)=>{
      this.iS.list().subscribe((data)=>{
        this.iS.setList(data);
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
