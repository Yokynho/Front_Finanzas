import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { CuotasService } from '../../services/cuotas.service';
import { CreditosService } from '../../services/creditos.service';
import { Cuotas } from '../../models/Cuotas';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-indicadoresfinancieros',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatTableModule, MatProgressSpinnerModule, MatButtonModule],
  templateUrl: './indicadoresfinancieros.component.html',
  styleUrls: ['./indicadoresfinancieros.component.css'],
  providers: [DecimalPipe]
})
export class IndicadoresfinancierosComponent implements OnInit {
  cuotas: Cuotas[] = []
  displayedColumns: string[] = ['mes','tea','tem','plazo_gracia','saldo_inicial','interes','cuota','amortizacion','saldo_final', 'flujo']
  loading = false
  creditId: number | null = null
  creditTea: number | null = null
  van: number | null = null
  tir: number | null = null
  tcea: number | null = null

  // Agregados para mostrar bonos aplicados
  bonosAplicados: string[] = [];
  showBonosModal = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cuotasService: CuotasService,
    private creditosService: CreditosService,
    private cdr: ChangeDetectorRef,
    private decimalPipe: DecimalPipe
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['id'] ? Number(params['id']) : null
      if (id) {
        this.creditId = id
        this.loadAndSimulate(id)
      }
    })
  }

  private extractMetric(rows: Cuotas[], key: 'van' | 'tir' | 'tcea'): number | null {
    if (!rows || rows.length === 0) return null
    // prefer first non-null/undefined value
    for (const r of rows) {
      const val = (r as any)[key]
      if (val !== undefined && val !== null) {
        const n = Number(val)
        if (!isNaN(n)) return n
      }
    }
    // fallback: check last row
    const last = rows[rows.length - 1]
    const lastVal = (last as any)[key]
    if (lastVal !== undefined && lastVal !== null) {
      const n = Number(lastVal)
      if (!isNaN(n)) return n
    }
    return null
  }

  private loadAndSimulate(id: number) {
    this.loading = true
    // fetch the credit to extract parameters
    this.creditosService.listId(id).subscribe({
      next: credit => {
        // store TEA for display
        this.creditTea = Number(credit.valor_taza ?? 0)

        // call the backend amortization generator
        this.cuotasService.generarTablaAmortizacion(
          Number(credit.monto_financiar ?? 0),
          Number(credit.cuota_inicial ?? 0),
          Number(credit.valor_taza ?? 0),
          Number(credit.plazo ?? 0),
          String(credit.tipo_periodo_gracia ?? ''),
          Number(credit.periodo_gracia ?? 0),
          String(credit.entidades?.nombre_entidad ?? ''),
          Boolean(credit.usuario?.aplicaBonoIntegrador ?? false),
          Boolean(credit.inmuebles?.viviendaSostenible ?? false),
          Boolean(credit.inmuebles?.aplicaBonoTP ?? false),
          String(credit.inmuebles?.tipoVivienda ?? '')
        ).subscribe({
          next: (rows: Cuotas[]) => {
            this.cuotas = rows
            // extract metrics: prefer first non-null value, fallback to last
            this.van = this.extractMetric(rows, 'van')
            this.tir = this.extractMetric(rows, 'tir')
            this.tcea = this.extractMetric(rows, 'tcea')

            this.loading = false
            this.cdr.markForCheck()
          },
          error: err => {
            console.error('Error cargando tabla de amortizacion', err)
            this.loading = false
            this.cdr.markForCheck()
          }
        })


        this.bonosAplicados = [];

        

        if(!credit.inmuebles?.aplicaBonoTP){
          this.bonosAplicados.push('Bono Buen Pagador');
          if (credit.usuario?.aplicaBonoIntegrador) {
          this.bonosAplicados.push('Bono Integrador');
          }
          if (credit.inmuebles?.viviendaSostenible) {
          this.bonosAplicados.push('Bono Verde / Vivienda Sostenible');
        }
          
        }
        if (credit.inmuebles?.aplicaBonoTP) {
          this.bonosAplicados.push('Bono Techo Propio');
        }
        

        if (credit.inmuebles?.tipoVivienda) {
          this.bonosAplicados.push('Tipo de Vivienda: ' + credit.inmuebles.tipoVivienda);
        }



      },
      error: err => {
        console.error('Error cargando credito', err)
        this.loading = false
        this.cdr.markForCheck()
      }
    })
  }

  openBonosModal() {
  this.showBonosModal = true;
  }

  closeBonosModal() {
    this.showBonosModal = false;
  }

  formatNumber(value: number | undefined | null): string {
    if (value == null) return '-'
    return this.decimalPipe.transform(value, '1.2-2') || String(value)
  }

  back() {
    this.router.navigate(['../'], { relativeTo: this.route })
  }
}
