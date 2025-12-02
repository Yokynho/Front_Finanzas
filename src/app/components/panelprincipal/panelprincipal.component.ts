import { Component } from '@angular/core';
import { InmueblesService } from '../../services/inmuebles.service';
import { CommonModule, DecimalPipe } from '@angular/common';
import { UsuariosService } from '../../services/usuarios.service';
import { Creditos } from '../../models/Creditos';
import { CreditosService } from '../../services/creditos.service';

@Component({
  selector: 'app-panelprincipal',
  imports: [DecimalPipe,
            CommonModule
  ],
  templateUrl: './panelprincipal.component.html',
  styleUrl: './panelprincipal.component.css'
})
export class PanelprincipalComponent {
  precioPromedio: number = 0;
  totalUsuarios: number = 0;
  creditos: Creditos[] = [];

  constructor(private inmueblesService: InmueblesService,
              private usuariosService: UsuariosService,
              private creditosService: CreditosService,
  ) {}

ngOnInit(): void {
  this.inmueblesService.getPrecioPromedio().subscribe(data => {
    this.precioPromedio = data;
  });

  this.usuariosService.getTotalUsuario().subscribe(data => {
     this.totalUsuarios = data;
  });

  this.creditosService.list().subscribe(data => {
      this.creditos = data;
      this.creditos = data.slice(-10).reverse();
    });
    

}

}
