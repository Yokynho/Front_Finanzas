import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { EntidadesFinancieras } from '../../../models/EntidadesFinancieras';
import { EntidadesfinancierasService } from '../../../services/entidadesfinancieras.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-creaeditaentidades',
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
  templateUrl: './creaeditaentidades.component.html',
  styleUrl: './creaeditaentidades.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class CreaeditaentidadesComponent implements OnInit{
  form:FormGroup=new FormGroup({});
  entidades:EntidadesFinancieras=new EntidadesFinancieras();
  id:number=0;
  edicion:boolean=false;

  isModalOpen = false;
  @Output() close = new EventEmitter<void>();

  onCloseModal() {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      this.router.navigate(['home/entidades']);
    }
  }

  

  listaEntidadFinanciera: { value: string; viewValue: string }[] = [
  { value: 'Banco de Crédito del Perú', viewValue: 'Banco de Crédito del Perú' },
  { value: 'Interbank', viewValue: 'Interbank' },
  { value: 'Banco Pichincha', viewValue: 'Banco Pichincha' },
  { value: 'BanBif', viewValue: 'BanBif' },
  { value: 'BBVA Perú', viewValue: 'BBVA Perú' },
  { value: 'Scotiabank', viewValue: 'Scotiabank' },
  { value: 'Banco GNB del Perú', viewValue: 'Banco GNB del Perú' },
  { value: 'Banco de Comercio', viewValue: 'Banco de Comercio' },
  { value: 'CMAC Huancayo', viewValue: 'CMAC Huancayo' },
  { value: 'CMAC Ica', viewValue: 'CMAC Ica' },
  { value: 'CMAC Cusco', viewValue: 'CMAC Cusco' },
  { value: 'CMAC Trujillo', viewValue: 'CMAC Trujillo' },
  { value: 'CMAC Maynas', viewValue: 'CMAC Maynas' },
  { value: 'CMAC Arequipa', viewValue: 'CMAC Arequipa' },
  { value: 'Financiera Efectiva', viewValue: 'Financiera Efectiva' },
  { value: 'Financiera CrediScotia', viewValue: 'Financiera CrediScotia' },
  { value: 'Vívela', viewValue: 'Vívela' },
  { value: 'CRAC Raíz', viewValue: 'CRAC Raíz' }
];


  constructor(
    private formBuilder: FormBuilder,
    private eS: EntidadesfinancierasService,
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
      hcodigo:[''],
      hnombre: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
      hplazo: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]+$'),
        Validators.min(5),
        Validators.max(25)
      ]),

      //hmoneda: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-ZñÑáéíóúÁÉÍÓÚ ]{2,}$')]),
      hcontacto:new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ@. ]{5,}$')]),
      //htipoentidad: new FormControl('', [Validators.required]),
      hperiodo: new FormControl('', [Validators.required, Validators.pattern('^[0-9]+$')]),
      hcuota: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]+(\\.[0-9]+)?$'),
      Validators.min(7.5)]),

    });

  }
  insertar():void{
    if(this.form.valid){
      this.entidades.idEntidadFinanciera=this.form.value.hcodigo;
      this.entidades.nombre_entidad=this.form.value.hnombre;
      this.entidades.tipo_tasa='Efectiva (TEA)';
      this.entidades.plazo_maximo=this.form.value.hplazo;
      this.entidades.moneda='PEN';
      this.entidades.contacto=this.form.value.hcontacto;
      this.entidades.periodoGraciaMax=this.form.value.hperiodo;
      this.entidades.cuota_inicial_minima=this.form.value.hcuota;



      if(this.edicion){
        this.eS.update(this.entidades).subscribe((data)=>{
          this.eS.list().subscribe((data)=>{
            this.eS.setList(data);
            this.finish();
          });
        });
      } else{
        this.eS.insert(this.entidades).subscribe((data)=>{
          this.eS.list().subscribe((data)=>{
            this.eS.setList(data);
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
      this.router.navigate(['home/entidades']);
    }
  }
  init(){
      this.form = new FormGroup({
        hcodigo: new FormControl(''),
        hnombre: new FormControl(''),
        hplazo: new FormControl(''),
        
        hcontacto:new FormControl(''),
        hperiodo: new FormControl(''),
        hcuota: new FormControl(''),
      });
    if(this.edicion){
      this.eS.listId(this.id).subscribe((data)=>{
        this.form=new FormGroup({
          hcodigo: new FormControl(data.idEntidadFinanciera),
          hnombre: new FormControl(data.nombre_entidad),
          hplazo: new FormControl(data.plazo_maximo),
          
          hcontacto: new FormControl(data.contacto),
          hperiodo: new FormControl(data.periodoGraciaMax),
          hcuota: new FormControl(data.cuota_inicial_minima),
        });
      });
    } 
  }

}
