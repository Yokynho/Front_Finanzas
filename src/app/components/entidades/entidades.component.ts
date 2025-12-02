import { Component } from '@angular/core';
import { ListarentidadesComponent } from "./listarentidades/listarentidades.component";
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-entidades',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './entidades.component.html',
  styleUrl: './entidades.component.css'
})
export class EntidadesComponent {
  constructor(public route:ActivatedRoute){}
}
