import { Usuarios } from './Usuarios';
import { Inmuebles } from './Inmuebles';
import { EntidadesFinancieras } from './EntidadesFinancieras';

export class Creditos{
  idCreditos: number=0
  cuota_inicial:number=0
  monto_financiar:number=0
  plazo:number=0
  tipo_taza:string=""
  valor_taza:number=0
  capitalizacion:string=""
  tipo_periodo_gracia:string=""
  periodo_gracia:number=0
  fecha_desembolso:Date=new Date(Date.now())
  estado:string=""
  usuario:Usuarios=new Usuarios();
  inmuebles:Inmuebles=new Inmuebles();
  entidades:EntidadesFinancieras=new EntidadesFinancieras();
}
