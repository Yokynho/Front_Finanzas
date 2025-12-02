import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatNativeDateModule } from '@angular/material/core';
import { Usuarios } from '../../models/Usuarios';
import { UsuariosService } from '../../services/usuarios.service';
import { Roles } from '../../models/Roles';
import { RolesService } from '../../services/roles.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

export function fechaNacimientoValida(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;

  const fecha = new Date(control.value);
  const hoy = new Date();

  if (fecha >= hoy) {
    return { fechaInvalida: true };
  }

  const edad = hoy.getFullYear() - fecha.getFullYear();
  const cumple18 = edad > 18 || (edad === 18 &&
    (hoy.getMonth() > fecha.getMonth() ||
    (hoy.getMonth() === fecha.getMonth() && hoy.getDate() >= fecha.getDate())));

  if (!cumple18) {
    return { menorDeEdad: true };
  }

  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    ReactiveFormsModule,
  MatSelectModule, 
  MatDatepickerModule,
  MatNativeDateModule,
  MatIconModule,
  MatSlideToggleModule,],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class RegisterComponent implements OnInit{
  @Output() close = new EventEmitter<void>();
  form:FormGroup=new FormGroup({});

  usuarios:Usuarios=new Usuarios();
  id:number=0;



  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  username:string=''
  edicion:boolean=false;



  listaEstadoCivil: { value: String; viewValue: string }[] = [
    { value: 'Soltero(a)', viewValue: 'Soltero(a)' },
    { value: 'Casado(a)', viewValue: 'Casado(a)' },
    { value: 'Divorciado(a)', viewValue: 'Divorciado(a)' },
    { value: 'Viudo(a)', viewValue: 'Viudo(a)' },
    { value: 'Conviviente(a)', viewValue: 'Conviviente(a)' },
    { value: 'Separado(a)', viewValue: 'Separado(a)' },
  ];

  listaDistritos: { value: string; viewValue: string }[] = [
  { value: 'Ancón', viewValue: 'Ancón' },
  { value: 'Ate', viewValue: 'Ate' },
  { value: 'Barranco', viewValue: 'Barranco' },
  { value: 'Breña', viewValue: 'Breña' },
  { value: 'Carabayllo', viewValue: 'Carabayllo' },
  { value: 'Cercado de Lima', viewValue: 'Cercado de Lima' },
  { value: 'Chaclacayo', viewValue: 'Chaclacayo' },
  { value: 'Chorrillos', viewValue: 'Chorrillos' },
  { value: 'Cieneguilla', viewValue: 'Cieneguilla' },
  { value: 'Comas', viewValue: 'Comas' },
  { value: 'El Agustino', viewValue: 'El Agustino' },
  { value: 'Independencia', viewValue: 'Independencia' },
  { value: 'Jesús María', viewValue: 'Jesús María' },
  { value: 'La Molina', viewValue: 'La Molina' },
  { value: 'La Victoria', viewValue: 'La Victoria' },
  { value: 'Lince', viewValue: 'Lince' },
  { value: 'Los Olivos', viewValue: 'Los Olivos' },
  { value: 'Lurigancho', viewValue: 'Lurigancho' },
  { value: 'Lurín', viewValue: 'Lurín' },
  { value: 'Magdalena del Mar', viewValue: 'Magdalena del Mar' },
  { value: 'Miraflores', viewValue: 'Miraflores' },
  { value: 'Pachacámac', viewValue: 'Pachacámac' },
  { value: 'Pucusana', viewValue: 'Pucusana' },
  { value: 'Pueblo Libre', viewValue: 'Pueblo Libre' },
  { value: 'Puente Piedra', viewValue: 'Puente Piedra' },
  { value: 'Punta Hermosa', viewValue: 'Punta Hermosa' },
  { value: 'Punta Negra', viewValue: 'Punta Negra' },
  { value: 'Rímac', viewValue: 'Rímac' },
  { value: 'San Bartolo', viewValue: 'San Bartolo' },
  { value: 'San Borja', viewValue: 'San Borja' },
  { value: 'San Isidro', viewValue: 'San Isidro' },
  { value: 'San Juan de Lurigancho', viewValue: 'San Juan de Lurigancho' },
  { value: 'San Juan de Miraflores', viewValue: 'San Juan de Miraflores' },
  { value: 'San Luis', viewValue: 'San Luis' },
  { value: 'San Martín de Porres', viewValue: 'San Martín de Porres' },
  { value: 'San Miguel', viewValue: 'San Miguel' },
  { value: 'Santa Anita', viewValue: 'Santa Anita' },
  { value: 'Santa María del Mar', viewValue: 'Santa María del Mar' },
  { value: 'Santa Rosa', viewValue: 'Santa Rosa' },
  { value: 'Santiago de Surco', viewValue: 'Santiago de Surco' },
  { value: 'Surquillo', viewValue: 'Surquillo' },
  { value: 'Villa El Salvador', viewValue: 'Villa El Salvador' },
  { value: 'Villa María del Triunfo', viewValue: 'Villa María del Triunfo' }
];


listaProvincias: { value: string; viewValue: string }[] = [
  { value: 'Lima', viewValue: 'Lima' },
  { value: 'Callao', viewValue: 'Callao' },
  { value: 'Arequipa', viewValue: 'Arequipa' },
  { value: 'Cusco', viewValue: 'Cusco' },
  { value: 'La Libertad', viewValue: 'La Libertad' },
  { value: 'Piura', viewValue: 'Piura' },
  { value: 'Junín', viewValue: 'Junín' },
  { value: 'Áncash', viewValue: 'Áncash' },
  { value: 'Ica', viewValue: 'Ica' },
  { value: 'Lambayeque', viewValue: 'Lambayeque' },
  { value: 'Puno', viewValue: 'Puno' },
  { value: 'San Martín', viewValue: 'San Martín' },
  { value: 'Huánuco', viewValue: 'Huánuco' },
  { value: 'Ayacucho', viewValue: 'Ayacucho' },
  { value: 'Cajamarca', viewValue: 'Cajamarca' },
  { value: 'Tacna', viewValue: 'Tacna' },
  { value: 'Moquegua', viewValue: 'Moquegua' },
  { value: 'Madre de Dios', viewValue: 'Madre de Dios' },
  { value: 'Ucayali', viewValue: 'Ucayali' },
  { value: 'Tumbes', viewValue: 'Tumbes' },
  { value: 'Huancavelica', viewValue: 'Huancavelica' },
  { value: 'Apurímac', viewValue: 'Apurímac' },
  { value: 'Pasco', viewValue: 'Pasco' },
  { value: 'Amazonas', viewValue: 'Amazonas' },
  { value: 'Loreto', viewValue: 'Loreto' }
];


  constructor(
    private formBuilder: FormBuilder,
    private uS: UsuariosService,
    private rS: RolesService,
    public router: Router,
    private route: ActivatedRoute,
    private loginService: LoginService
 ){}
  

  ngOnInit(): void {
    this.username=this.loginService.showUsername();
    this.route.params.subscribe((data: Params)=>{
      this.id=data['id'];
      this.edicion=data['id']!=null;
      this.init();
    }); 

    this.form=this.formBuilder.group({
      hcodigo: [''],
        hnombres: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
        hapellidos: new FormControl('',[Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
        hdni: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{8}$')]),
        hfecha_nacimiento: new FormControl('', [Validators.required, fechaNacimientoValida]),
        hestado_civil: new FormControl('', Validators.required),
        hingreso: new FormControl('',[Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')]),
        htelefono: new FormControl('',[Validators.required, Validators.pattern('^[0-9]{8,12}$')]),
        hcorreo: new FormControl('',[Validators.required, Validators.email]),
        hdireccion: new FormControl('',[
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s.,#-]+$')]),
        hdistrito: new FormControl('',[Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
        hprovincia: new FormControl('',[Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
        husername: new FormControl('',[
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(30)]),
        hpassword: new FormControl('',[
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(30)]),
    });

  }

  insertar():void{
    if(this.form.valid){
      this.usuarios.idUsuarios=this.form.value.hcodigo;
      this.usuarios.nombres=this.form.value.hnombres;
      this.usuarios.apellidos=this.form.value.hapellidos;
      this.usuarios.dni=this.form.value.hdni;
      this.usuarios.fecha_nacimiento=this.form.value.hfecha_nacimiento;
      this.usuarios.estado_civil=this.form.value.hestado_civil;
      this.usuarios.ingreso_mensual=this.form.value.hingreso;
      this.usuarios.telefono=this.form.value.htelefono;
      this.usuarios.correo=this.form.value.hcorreo;
      this.usuarios.direccion=this.form.value.hdireccion;
      this.usuarios.distrito=this.form.value.hdistrito;
      this.usuarios.provincia=this.form.value.hprovincia;
      this.usuarios.username=this.form.value.husername;
      this.usuarios.password=this.form.value.hpassword;

      // Asignar fecha_registro y enabled automáticamente
      
      this.usuarios.fecha_registro = new Date();
      this.usuarios.enabled = true;
      this.usuarios.aplicaBonoIntegrador = false;
      

      
      this.uS.insert(this.usuarios).subscribe((data)=>{
          // After creating the user, fetch it by the username provided in the form
          this.uS.listByUsername(this.usuarios.username).subscribe((users)=>{

            const created = users && users.length>0 ? users[0] : null;
            if(created){
              // create a default role 'USUARIO' for the new user
              const rol = new Roles();
              rol.tipo = 'USUARIO';
              rol.usuario = created;
              this.rS.insert(rol).subscribe(()=>{
                // refresh list for this username and finish
                this.uS.listByUsername(this.usuarios.username).subscribe((data)=>{
                  this.uS.setList(data);
                  this.finish();
                });
              }, ()=>{
                // If role creation fails, still finish but log (or handle) as needed
                this.uS.listByUsername(this.usuarios.username).subscribe((data)=>{
                  this.uS.setList(data);
                  this.finish();
                });
              });
            } else {
              // If we couldn't retrieve the created user, just refresh full list and finish
              this.uS.list().subscribe((data)=>{
                this.uS.setList(data);
                this.finish();
              });
            }
          });
      });
      
    }
    // If form invalid: do nothing. If valid, navigation/emit is handled in finish().
  }

  private finish(): void {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['/login']);
    }
  }
  init(){

    this.form = new FormGroup({
        hcodigo: new FormControl(''),
        hnombres: new FormControl(''),
        hapellidos: new FormControl(''),
        hdni: new FormControl(''),
        hfecha_nacimiento: new FormControl(''),
        hestado_civil: new FormControl(''),
        hingreso: new FormControl(''),
        htelefono: new FormControl(''),
        hcorreo: new FormControl(''),
        hdireccion: new FormControl(''),
        hdistrito: new FormControl(''),
        hprovincia: new FormControl(''),
        husername: new FormControl(''),
        hpassword: new FormControl(''),
      });

      // Nuevo usuario: inicializar el formulario sin fecha ni enabled
      
    
  }
}
