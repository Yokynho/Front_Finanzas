import { Component } from '@angular/core';
import { ListarinmuebleComponent } from "./listarinmueble/listarinmueble.component";
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-inmuebles',
  standalone: true,
  imports: [RouterOutlet,ListarinmuebleComponent],
  templateUrl: './inmuebles.component.html',
  styleUrl: './inmuebles.component.css'
})
export class InmueblesComponent {
  constructor(public route:ActivatedRoute){}
}
