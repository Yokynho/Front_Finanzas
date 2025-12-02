import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter, MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { Creditos } from '../../../models/Creditos';
import { CreditosService } from '../../../services/creditos.service';
import { InmueblesService } from '../../../services/inmuebles.service';
import { UsuariosService } from '../../../services/usuarios.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../../services/login.service';
import { Inmuebles } from '../../../models/Inmuebles';
import { EntidadesFinancieras } from '../../../models/EntidadesFinancieras';
import { MatSelectModule } from '@angular/material/select';
import { Usuarios } from '../../../models/Usuarios';

@Component({
  selector: 'app-creaeditacredito',
  standalone: true,
  providers:[provideNativeDateAdapter()],
  imports: [CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    MatSelectModule,
    ],
  templateUrl: './creaeditacredito.component.html',
  styleUrl: './creaeditacredito.component.css',
})
export class CreaeditacreditoComponent implements OnChanges {
  @Output() close = new EventEmitter<void>();
  @Input() entity: EntidadesFinancieras | null = null;

  // placeholder model for the credit form
  form: FormGroup = new FormGroup({});
  credito: Creditos = new Creditos();
  id: number = 0;
  idUsuario: number = 0;
  idEntidad: number = 0;
  listaInmuebles: Inmuebles[] = [];
  selectedInmueble: Inmuebles | null = null;
  username:string=''
  edicion:boolean=false;
  private pendingEntity: EntidadesFinancieras | null = null;
  listaTiposPeriodos: { value: string; viewValue: string }[] = [
    {value: 'TOTAL', viewValue: 'TOTAL'},
    {value: 'PARCIAL', viewValue: 'PARCIAL'},
    {value: 'Sin P/G', viewValue: 'Sin P/G'},
  ];
  listaTasas: { value: string; viewValue: string }[] = [
    {value: 'Efectiva', viewValue: 'Efectiva'},
    {value: 'Nominal', viewValue: 'Nominal'},
  ];

  tasaEntidad: number=0;
  isSinPG: boolean = false;
  maxPeriodoGracia: number = 0;
  plazoMaximoEntidad: number = 0;


  constructor(
    private formBuilder: FormBuilder,
    private cS: CreditosService,
    private inmueblesService: InmueblesService,
    private usuariosService: UsuariosService,
    private router: Router,
    private route: ActivatedRoute,
    private loginService: LoginService,
    private cdr: ChangeDetectorRef,
  ) {}


  ngOnInit(): void {
    this.maxPeriodoGracia = this.entity?.periodoGraciaMax ?? 0;
    this.plazoMaximoEntidad = this.entity?.plazo_maximo ?? 0;
    this.username=this.loginService.showUsername();
    this.usuariosService.obtenerIdPorUsername(this.username).subscribe(id=>{
      this.idUsuario=id;
    });

    this.idEntidad=this.entity?.idEntidadFinanciera || 0;
    this.tasaEntidad=this.entity?.tasa_base || 0;

    this.route.params.subscribe((data:Params)=>{
      this.id=data['id'];
      this.edicion=data['id']!=null;
      this.init();
    });



    this.inmueblesService.list().subscribe(data=>{
      this.listaInmuebles = data;
    });
    

    this.form=this.formBuilder.group({
      hcodigo:[''],
      hinmueble:['', [Validators.required]],
      hcuotainicial:['', [
      Validators.required,
      Validators.pattern('^[0-9]+(\\.[0-9]+)?$'),
      Validators.min(7.5)]],
      hplazo:['', [Validators.required, 
        Validators.pattern('^[0-9]+$'),
        Validators.min(5),
        Validators.max(this.plazoMaximoEntidad)
      ]],
      //htipotasa:['', [Validators.required]],
      hmonto:['', [Validators.required]],

        // ← FALTANTES
      htipoperiodogracia:['', Validators.required],
      hperiodogracia: [
        { value: '', disabled: false },
        [Validators.required, Validators.max(this.maxPeriodoGracia)]],
      //hfechadeseembolso:['', Validators.required],

        
      hvalortasa: [''],

    });

    
  }


  onTipoPeriodoChange(value: string) {
  if (value === 'Sin P/G') {
    this.isSinPG = true;

    // Setear a 0 y bloquear edición
    this.form.patchValue({ hperiodogracia: 0 });
    this.form.get('hperiodogracia')?.disable();

  } else {
    this.isSinPG = false;

    // Habilitar input
    this.form.get('hperiodogracia')?.enable();

    // Validar máximo permitido
    const control = this.form.get('hperiodogracia');
    if (control) {
      control.setValidators([
        Validators.required,
        Validators.max(this.maxPeriodoGracia),
        Validators.min(0)
      ]);
      control.updateValueAndValidity();
    }
  }

  this.cdr.markForCheck();
}

  

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['entity'] && changes['entity'].currentValue) {
      const e = changes['entity'].currentValue as EntidadesFinancieras;
      if (this.form && this.form.contains && this.form.contains('hvalortasa')) {
        this.patchFormFromEntity(e);
      } else {
        this.pendingEntity = e;
      }
    }
  }

  private patchFormFromEntity(e: EntidadesFinancieras) {
    // Example: prefill tasa (hvalortasa) and tipo tasa (htipotasa) from the selected entity
    // You can extend this mapping for other fields as needed.
    try {
      this.form.patchValue({
        hvalortasa: e.tasa_base ?? this.form.value.hvalortasa,
        htipotasa: e.tipo_tasa ?? this.form.value.htipotasa,
        // optionally set defaults for plazo/moneda/etc. if your entity exposes them
      });
      // keep some component-level copies so template and insertar() can read them
      this.idEntidad = e.idEntidadFinanciera ?? this.idEntidad;
      this.tasaEntidad = e.tasa_base ?? this.tasaEntidad;
      // ensure OnPush view updates
      this.cdr.markForCheck();
    } catch (err) {
      // ignore if form not yet initialized
    }



  }

  /**
   * Persist the credit and return the Observable for the request.
   * Caller should subscribe to be notified when the operation completes.
   */
  insertar() {
    if (!this.form.valid) {
      return null;
    }

    this.credito.idCreditos = this.form.value.hcodigo;
    this.credito.cuota_inicial = this.form.value.hcuotainicial;
    this.credito.monto_financiar = this.form.value.hmonto;
    this.credito.plazo = this.form.value.hplazo;
    this.credito.tipo_taza = 'Efectiva';
    this.credito.valor_taza = this.tasaEntidad;
    this.credito.capitalizacion = 'Mensual';
    this.credito.tipo_periodo_gracia = this.form.value.htipoperiodogracia;
    this.credito.periodo_gracia = this.form.value.hperiodogracia;
    this.credito.estado = 'Guardado...';

    this.credito.usuario.idUsuarios = this.idUsuario;
    this.credito.inmuebles.idInmuebles = this.form.value.hinmueble;
    this.credito.entidades.idEntidadFinanciera = this.idEntidad;

    if (!this.edicion){
      this.credito.fecha_desembolso=new Date();
    }

    if (this.edicion) {
      return this.cS.update(this.credito);
    } else {
      return this.cS.insert(this.credito);
    }

  

  }

  /**
   * Called when the user selects an inmueble from the dropdown.
   * We auto-fill the monto (hmonto) with the inmueble.precio_venta and
   * keep the selected id in the hinmueble control (already handled by the select).
   */
  onInmuebleSelected(event: Event) {
  const value = (event.target as HTMLSelectElement).value;

  const selectedId = Number(value);

  const inm = this.listaInmuebles.find(i => i.idInmuebles === selectedId);

  if (inm) {
    this.form.patchValue({
      hmonto: inm.precio_venta
    });

    this.selectedInmueble = inm;
    this.cdr.markForCheck();
  }
}

  init() {
  if (this.edicion) {
    this.cS.listId(this.id).subscribe((data) => {
      this.form.patchValue({
        hcodigo: data.idCreditos,
        hcuotainicial: data.cuota_inicial,
        hmonto: data.monto_financiar,
        hplazo: data.plazo,
        htipoperiodogracia: data.tipo_periodo_gracia,
        hperiodogracia: data.periodo_gracia,
        hfechadeseembolso: data.fecha_desembolso,
        hinmueble: data.inmuebles.idInmuebles,
      });

      this.credito.fecha_desembolso = data.fecha_desembolso;

      this.form.enable();
      this.cdr.markForCheck();
    });
  } else {
    // modo creación, nada especial
    this.form.enable();
  }

  // si había entidad pendiente, aplicarla
  if (this.pendingEntity) {
    this.patchFormFromEntity(this.pendingEntity);
    this.pendingEntity = null;
  }
}




  onClose() {
    if (this.close.observers.length > 0) {
      this.close.emit();
    } else {
      // If used as routed page, return to entidades list
      this.router.navigate(['home/entidades']);
    }
  }

  onSubmit() {
    // Persist first, then close and navigate. If used as modal, emit close then navigate.
    const req = this.insertar();
    if (req) {
      req.subscribe({
        next: () => {
          // refresh list in service
          this.cS.list().subscribe((data) => this.cS.setList(data));
          if (this.close.observers.length > 0) {
            this.close.emit();
            // navigate to credit list route so the app shows only the credit listing
            this.router.navigate(['home', 'entidades', 'creditos']);
          } else {
            this.router.navigate(['home', 'entidades', 'creditos']);
          }
        },
        error: (err) => {
          console.error('Error saving credito', err);
        }
      });
    } else {
      // form invalid: mark controls
      this.form.markAllAsTouched();
    }
  }
}
