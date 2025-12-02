import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterModule } from '@angular/router';
import { CreaeditarolesComponent } from '../creaeditaroles/creaeditaroles.component';
import { Roles } from '../../../models/Roles';
import { RolesService } from '../../../services/roles.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-listaroles',
  standalone: true,
  imports: [MatTableModule,  MatIconModule, MatButtonModule, RouterModule, CommonModule, RouterLink,   MatDividerModule, CreaeditarolesComponent],
  templateUrl: './listaroles.component.html',
  styleUrl: './listaroles.component.css'
})
export class ListarolesComponent implements OnInit{
  role: string = '';
  dataSource: MatTableDataSource<Roles> = new MatTableDataSource();
  displayedColumns: string[] = [
    'c1',
    'c2',
    'accion01',
    'accion02'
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
  
  constructor(private rS: RolesService,
    private snackBar: MatSnackBar,
    private loginService: LoginService
  ) {}

  ngOnInit(): void{
    this.rS.list().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
      if (this.dataSource.data.length === 0) {
        this.mostrarMensajeSinDatos();
      }
    });
      this.rS.getList().subscribe((data)=>{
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
    this.rS.delete(id).subscribe((data)=>{
      this.rS.list().subscribe((data)=>{
        this.rS.setList(data);
      })
    })
  }
  

}
