import { Component } from '@angular/core';
import { Router,RouterModule, RouterOutlet,ActivatedRoute } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { LoginService } from './services/login.service';
import { LoginComponent } from './components/login/login.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule,
    RouterOutlet,
    MatToolbarModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    CommonModule,
    
    
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MiViviendaPRO';
  role: string=''
  constructor(public route:ActivatedRoute,
  ){}

  
}
