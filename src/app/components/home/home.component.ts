import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { VistaComponent } from '../vista/vista.component';
import { FooterComponent } from '../footer/footer.component';
import { PanelprincipalComponent } from '../panelprincipal/panelprincipal.component';

@Component({
  selector: 'app-home',
    standalone: true,
  imports: [CommonModule,
            RouterModule,
            HeaderComponent,
            SidebarComponent,
            FooterComponent,
            RouterOutlet

            
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  role: string = '';
  constructor(private loginService: LoginService) {}
  cerrar() {
    sessionStorage.clear();
  }

  verificar() {
    this.role = this.loginService.showRole();
    return this.loginService.verificar();
  }

  isAdmin(){
    return this.role==='ADMIN';
  }
  isUsuario(){
    return this.role==='USUARIO';
  }
}
