import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Inmuebles } from '../../../models/Inmuebles';
import { InmueblesService } from '../../../services/inmuebles.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-creaeditainmueble',
  providers:[provideNativeDateAdapter()],
  imports: [CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule, 
    MatDatepickerModule,
    MatIconModule,
    MatSlideToggleModule],
  templateUrl: './creaeditainmueble.component.html',
  styleUrl: './creaeditainmueble.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class CreaeditainmuebleComponent implements OnInit{
  form:FormGroup=new FormGroup({});
  inmuebles:Inmuebles=new Inmuebles();
  id:number=0;
  edicion:boolean=false;

  isModalOpen = false;
  @Output() close = new EventEmitter<void>();

  onCloseModal() {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['home/inmuebles']);
    }
  }

  listaTipoVivienda: { value: string; viewValue: string }[] = [
  { value: 'Unifamiliar', viewValue: 'Unifamiliar' },
  { value: 'Multifamiliar', viewValue: 'Multifamiliar' },
  { value: 'Conjunto Residencial / Quinta', viewValue: 'Conjunto Residencial / Quinta' },
  { value: 'VIS en Lote Unifamiliar', viewValue: 'VIS en Lote Unifamiliar' },
  { value: 'VIS en Edificio Multifamiliar / Conjunto Residencial / Quinta', viewValue: 'VIS en Edificio Multifamiliar / Conjunto Residencial / Quinta' },
  { value: 'VIS Priorizada en Lote Unifamiliar', viewValue: 'VIS Priorizada en Lote Unifamiliar' },
  { value: 'VIS Priorizada en Edificio Multifamiliar / Conjunto Residencial / Quinta', viewValue: 'VIS Priorizada en Edificio Multifamiliar / Conjunto Residencial / Quinta' }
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
    private iS: InmueblesService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void {
    this.route.params.subscribe((data: Params)=>{
      this.id=data['id'];
      this.edicion=data['id']!=null;
      this.init();
    }); 

    this.form=this.formBuilder.group({
      hcodigo: [''],
      hdescripcion: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
      hdireccion: new FormControl('',[
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\\s.,#-]+$')]),
      hdistrito: new FormControl('', [Validators.required]),
      hprovincia: new FormControl('', [Validators.required]),


      hprecio_venta: new FormControl('',[Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')]),
      //hmoneda:new FormControl('', [Validators.required]),
      harea_construida: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')]),
      hn_habitaciones: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+$')]),
      hn_banios: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+$')]),
      //hestado: new FormControl('', [Validators.required]),

      htipovivienda: new FormControl('', [Validators.required]),
      
      //hprograma: new FormControl('', [Validators.required]),
      hvis:new FormControl(false),
    });

  }
  insertar():void{
    if(this.form.valid){
      this.inmuebles.idInmuebles=this.form.value.hcodigo;
      this.inmuebles.descripcion=this.form.value.hdescripcion;
      this.inmuebles.direccion=this.form.value.hdireccion;
      this.inmuebles.distrito=this.form.value.hdistrito;
      this.inmuebles.provincia=this.form.value.hprovincia;
      this.inmuebles.precio_venta=this.form.value.hprecio_venta;
      this.inmuebles.moneda='Soles';
      this.inmuebles.area_construida=this.form.value.harea_construida;
      this.inmuebles.n_habitaciones=this.form.value.hn_habitaciones;
      this.inmuebles.n_banios=this.form.value.hn_banios;
      this.inmuebles.estado='DISPONIBLE';
      this.inmuebles.tipoVivienda=this.form.value.htipovivienda;
      //this.inmuebles.programa=this.form.value.hprograma;

  
      this.inmuebles.aplicaBonoTP = false;
      this.inmuebles.aplica_bonobp = false;
      this.inmuebles.viviendaSostenible = this.form.value.hvis;

      // Asignar fecha_registro y enabled automáticamente
      

      if(this.edicion){
        this.iS.update(this.inmuebles).subscribe((data)=>{
          this.iS.list().subscribe((data)=>{
            this.iS.setList(data);
            this.finish();
          });
        });
      } else{
        this.iS.insert(this.inmuebles).subscribe((data)=>{
          this.iS.list().subscribe((data)=>{
            this.iS.setList(data);
            this.finish();
          });
        });
      }
    }
  }

  private finish(): void {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['home/inmuebles']);
    }
  }
  init(){
      this.form = new FormGroup({
        hcodigo: new FormControl(''),
        hdescripcion: new FormControl(''),
        hdireccion: new FormControl(''),
        hdistrito: new FormControl(''),
        hprovincia: new FormControl(''),
        hprecio_venta: new FormControl(''),
        harea_construida: new FormControl(''),
        hn_habitaciones: new FormControl(''),
        hn_banios: new FormControl(''),
        htipovivienda: new FormControl(''),
        hvis:new FormControl(''),
        
      });
    if(this.edicion){
      this.iS.listId(this.id).subscribe((data)=>{
        this.form=new FormGroup({
          hcodigo: new FormControl(data.idInmuebles),
          hdescripcion: new FormControl(data.descripcion),
          hdireccion: new FormControl(data.direccion),
          hdistrito: new FormControl(data.distrito),
          hprovincia: new FormControl(data.provincia),
          hprecio_venta: new FormControl(data.precio_venta),
          harea_construida: new FormControl(data.area_construida),
          hn_habitaciones: new FormControl(data.n_habitaciones),
          hn_banios: new FormControl(data.n_banios),
          htipovivienda: new FormControl(data.tipoVivienda),
          hvis:new FormControl(data.viviendaSostenible),
        });
      });
    } 
  }
}


