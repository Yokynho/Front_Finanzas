import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, OnInit, Output, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Roles } from '../../../models/Roles';
import { RolesService } from '../../../services/roles.service';
import { UsuariosService } from '../../../services/usuarios.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Usuarios } from '../../../models/Usuarios';

@Component({
  selector: 'app-creaeditaroles',
  standalone: true,
  imports: [CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule, 
    MatIconModule,
    MatSlideToggleModule,],
  templateUrl: './creaeditaroles.component.html',
  styleUrl: './creaeditaroles.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreaeditarolesComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  form:FormGroup=new FormGroup({});

  roles:Roles=new Roles();
  id:number=0;
  edicion:boolean=false;

  isModalOpen = false;

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  listaTipos:{ value: string; viewValue: string }[] = [
    { value: 'ADMIN', viewValue: 'ADMIN' },
    { value: 'USUARIO', viewValue: 'USUARIO' },
  ];

  listaUsuarios: Usuarios[]=[];
  
  onClose() {
    // If a parent is listening (used as a modal) emit the close event.
    // Otherwise (used as a routed page) navigate back to the users list.
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['home/roles']);
    }
  }

  openModal() {
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  constructor(
    private formBuilder: FormBuilder,
    private rS: RolesService,
    private uS: UsuariosService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.route.params.subscribe((data: Params)=>{
      this.id=data['id'];
      this.edicion=data['id']!=null;
      this.init();
    }); 
    this.uS.list().subscribe((data)=>{
      this.listaUsuarios = data;
    });
  }

  insertar():void{
    if(this.form.valid){
      this.roles.idRoles=this.form.value.hcodigo;
      this.roles.tipo=this.form.value.htipo;
      this.roles.usuario.idUsuarios=this.form.value.husuario;

      if(this.edicion){
        this.rS.update(this.roles).subscribe((data)=>{
          this.rS.list().subscribe((data)=>{
            this.rS.setList(data);
            this.finish();
          });
        });
      } else{
        this.rS.insert(this.roles).subscribe((data)=>{
          this.rS.list().subscribe((data)=>{
            this.rS.setList(data);
            this.finish();
          });
        });
      }
    }
    // If form invalid: do nothing. If valid, navigation/emit is handled in finish().
  }

  private finish(): void {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['home/roles']);
    }
  }
  init(){

    this.form = new FormGroup({
        hcodigo: new FormControl(''),
        htipo: new FormControl(''),
        husuario: new FormControl(''),
        
      });


    if(this.edicion){
      this.rS.listId(this.id).subscribe((data)=>{
        this.form=new FormGroup({
          hcodigo: new FormControl(data.idRoles),
          htipo: new FormControl(data.tipo),
          husuario: new FormControl(data.usuario.idUsuarios),

        });
      });
    } 
      // Nuevo usuario: inicializar el formulario sin fecha ni enabled
      
    
  }

}
