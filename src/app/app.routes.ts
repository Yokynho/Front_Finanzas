import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { CreaeditausuarioComponent } from './components/usuarios/creaeditausuario/creaeditausuario.component';
import { InmueblesComponent } from './components/inmuebles/inmuebles.component';
import { CreaeditainmuebleComponent } from './components/inmuebles/creaeditainmueble/creaeditainmueble.component';
import { EntidadesComponent } from './components/entidades/entidades.component';
import { CreditosComponent } from './components/creditos/creditos.component';
import { CreaeditacreditoComponent } from './components/creditos/creaeditacredito/creaeditacredito.component';
import { RolesComponent } from './components/roles/roles.component';
import { CreaeditarolesComponent } from './components/roles/creaeditaroles/creaeditaroles.component';
import { RegisterComponent } from './components/register/register.component';
import { CreaeditaentidadesComponent } from './components/entidades/creaeditaentidades/creaeditaentidades.component';
import { ListarentidadesComponent } from './components/entidades/listarentidades/listarentidades.component';
import { IndicadoresfinancierosComponent } from './components/indicadoresfinancieros/indicadoresfinancieros.component';
import { BonosComponent } from './components/bonos/bonos.component';
import { PanelprincipalComponent } from './components/panelprincipal/panelprincipal.component';

export const routes: Routes = [
    {
        path:'home',
        component:HomeComponent,
        children:[
          {
          path: '',
          redirectTo: 'dashboard',
          pathMatch: 'full'
          },
          {
            path:'dashboard',
            component: PanelprincipalComponent,
          },
          {
            path:'usuarios',
            component:UsuariosComponent,
            children:[
              {
                path:'nuevo',
                component:CreaeditausuarioComponent,
              },
              {
                path:'ediciones/:id',
                component:CreaeditausuarioComponent,
              }
            ],
          },
          {
            path:'inmuebles',
            component:InmueblesComponent,
            children:[
              {
                path:'nuevo',
                component:CreaeditainmuebleComponent,
              },
              {
                path:'ediciones/:id',
                component:CreaeditainmuebleComponent,
              }
            ],
          },
          
          {
            path:'entidades',
            component:EntidadesComponent,
            children:[
              {
                    path:'ediciones/:id',
                    component: CreaeditaentidadesComponent,
                  },
                  {
                    path:'',
                    component: ListarentidadesComponent,
                  },
                  {
                    path:'creditos',
                    component: CreditosComponent,
                    children:[
                      {
                        path:'nuevo',
                        component: CreaeditacreditoComponent,
                      },
                      {
                        path:'ediciones/:id',
                        component: CreaeditacreditoComponent,
                      },
                      {
                        path:'indicadores',
                        component: IndicadoresfinancierosComponent,
                      }
                    ],
                  },
              {
                path:'indicadores',
                component: IndicadoresfinancierosComponent,
              }
            ],
          },
          {
            path:'roles',
            component: RolesComponent,
            children:[
              {
                path:'ediciones/:id',
                component:CreaeditarolesComponent
              }
            ]
          },
        ],
    },
    {
      path:'register',
      component:RegisterComponent
    },
  
  //{ 
      //  path: 'login', 
        //redirectTo:'login',
        //component:LoginComponent
    //}, 
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: '**', redirectTo: 'login' }
];
