import { Component } from '@angular/core';
import { ListarcreditosComponent } from "./listarcreditos/listarcreditos.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-creditos',
  imports: [ RouterOutlet, ListarcreditosComponent],
  templateUrl: './creditos.component.html',
  styleUrl: './creditos.component.css'
})
export class CreditosComponent {

}
