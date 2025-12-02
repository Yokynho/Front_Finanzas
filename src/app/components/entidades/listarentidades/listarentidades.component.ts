import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterModule, RouterOutlet, Router } from '@angular/router';
import { CreaeditacreditoComponent } from '../../creditos/creaeditacredito/creaeditacredito.component';
import { EntidadesFinancieras } from '../../../models/EntidadesFinancieras';
import { EntidadesfinancierasService } from '../../../services/entidadesfinancieras.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';
import { CreaeditaentidadesComponent } from "../creaeditaentidades/creaeditaentidades.component";

@Component({
  selector: 'app-listarentidades',
  standalone: true,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    RouterModule,
    CommonModule,
    RouterOutlet,
    MatDividerModule,
    MatCardModule,
    CreaeditaentidadesComponent,
    CreaeditacreditoComponent
  ],
  templateUrl: './listarentidades.component.html',
  styleUrl: './listarentidades.component.css'
})
export class ListarentidadesComponent implements OnInit{
  dataSource: MatTableDataSource<EntidadesFinancieras> = new MatTableDataSource();
  // Separate flags for the two different modals so they don't clash
  isEntidadModalOpen = false;
  isCreditoModalOpen = false;
  selectedEntity: EntidadesFinancieras | null = null;
  role: string = '';

  openModal() {
    // kept for backward compatibility if others call it — open entidad modal
    this.isEntidadModalOpen = true;
  }
  
  // New explicit modal controls
  openEntidadModal() {
    this.isEntidadModalOpen = true;
  }

  closeEntidadModal() {
    this.isEntidadModalOpen = false;
  }

  openCreditoModal() {
    this.isCreditoModalOpen = true;
  }

  closeCreditoModal() {
    this.isCreditoModalOpen = false;
  }

  constructor(private eS: EntidadesfinancierasService,
    private snackBar: MatSnackBar,
    private loginService: LoginService,
    private router: Router
  ) {}



  ngOnInit(): void {
    this.role=this.loginService.showRole();

    this.eS.list().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
      if (this.dataSource.data.length === 0) {
        this.mostrarMensajeSinDatos();
      }
    });
    this.eS.getList().subscribe((data)=>{
      this.dataSource=new MatTableDataSource(data);
    });
  }

  logosEntidad: any = {
  "Banco de Crédito del Perú": "assets/Entidades/banco_de_credito.png",
  "Interbank": "assets/Entidades/interbank.png",
  "Banco Pichincha": "assets/Entidades/banco_pichincha.png",
  "BanBif": "assets/Entidades/banbif.png",
  "BBVA Perú": "assets/Entidades/bbva.png",
  "Scotiabank": "assets/Entidades/scotiabank.png",
  "Banco GNB del Perú": "assets/Entidades/banco_gnb.png",
  "Banco de Comercio": "assets/Entidades/banco_de_comercio.png",

  "CMAC Huancayo": "assets/Entidades/cmac_huancayo.png",
  "CMAC Ica": "assets/Entidades/cmac_ica.png",
  "CMAC Cusco": "assets/Entidades/cmac_cusco.png",
  "CMAC Trujillo": "assets/Entidades/cmac_trujillo.png",
  "CMAC Maynas": "assets/Entidades/cmac_maynas.png",
  "CMAC Arequipa": "assets/Entidades/cmac_arequipa.png",

  "Financiera Efectiva": "assets/Entidades/financiera_efectiva.png",
  "Financiera CrediScotia": "assets/Entidades/crediescotia.png",
  "Vívela": "assets/Entidades/vivela.png",

  "CRAC Raíz": "assets/Entidades/crac_raiz.png"

  };

  mostrarMensajeSinDatos() {
    this.snackBar.open('No hay datos agregados...', 'Cerrar', {
      duration: 3000, // Duración en milisegundos
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  eliminar(id:number){
    this.eS.delete(id).subscribe((data)=>{
      this.eS.list().subscribe((data)=>{
        this.eS.setList(data);
      })
    })
  }

  openSimulation(entity: EntidadesFinancieras) {
    this.selectedEntity = entity;
    // Open inline modal and pass the selected entity. We avoid navigating so the modal receives the @Input.
    this.isCreditoModalOpen = true;
  }

  onChildClose() {
    this.isCreditoModalOpen = false;
    this.selectedEntity = null;
  }

  isUsuario(){
    return this.role === 'USUARIO';
  }
  isAdmin(){
    return this.role === 'ADMIN';
  }
}
