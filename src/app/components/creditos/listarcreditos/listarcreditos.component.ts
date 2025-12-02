import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterModule } from '@angular/router';
import { Creditos } from '../../../models/Creditos';
import { CreditosService } from '../../../services/creditos.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-listarcreditos',
  standalone: true,
  imports: [MatTableModule, MatIconModule, MatButtonModule, RouterModule, CommonModule,   MatDividerModule],
  templateUrl: './listarcreditos.component.html',
  styleUrl: './listarcreditos.component.css'
})
export class ListarcreditosComponent implements OnInit{

  role: string = '';
  dataSource: MatTableDataSource<Creditos> = new MatTableDataSource();
  displayedColumns: string[] = [
    'c1',
    'c2',
    'c3',
    'c4',
    'c5',
    'c6',
    'c7',
    'c8',
    
    'accion02'
  ];
  username:string=''
  id:any
  isModalOpen = false;
  isFiltered = false;

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }
  

  constructor(private cS: CreditosService,
    private snackBar: MatSnackBar,
    private loginService: LoginService,
    private router: Router
  ) {}


  ngOnInit(): void {
    this.role=this.loginService.showRole();
    this.username=this.loginService.showUsername();
    this.loadList();
    

    //this.cS.getList().subscribe((data)=>{
      //this.dataSource=new MatTableDataSource(data);
    //});

    
  }

  loadList() {
    // load the full list according to role
    if (this.isAdmin()) {
      this.cS.list().subscribe((data)=>{
        this.dataSource=new MatTableDataSource(data);
        this.isFiltered = false;
        if (this.dataSource.data.length === 0) {
          this.mostrarMensajeSinDatos();
        }
      });
    } else {
      this.cS.listByUsername(this.username).subscribe((data) => {
        this.dataSource = new MatTableDataSource(data);
        this.isFiltered = false;
        if (this.dataSource.data.length === 0) {
          this.mostrarMensajeSinDatos();
        }
      });
    }
  }

  showOnly(id: number) {
    // fetch a single credit and display only it
    // navigate first so the indicadores view can react to the query param
    this.router.navigate(['/home','entidades','creditos','indicadores'], { queryParams: { id: id } });
    this.cS.listId(id).subscribe({
      next: (credit) => {
        this.dataSource = new MatTableDataSource([credit]);
        this.isFiltered = true;
      },
      error: (err) => {
        console.error('Error fetching credit by id', err);
        this.snackBar.open('No se pudo cargar el crédito seleccionado', 'Cerrar', { duration: 3000 });
      }
    });
  }

  showAll() {
    this.loadList();
  }
  mostrarMensajeSinDatos() {
    this.snackBar.open('No hay datos agregados...', 'Cerrar', {
      duration: 3000, // Duración en milisegundos
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  isUsuario(){
    return this.role === 'USUARIO';
  }
  isAdmin(){
    return this.role === 'ADMIN';
  }

}
