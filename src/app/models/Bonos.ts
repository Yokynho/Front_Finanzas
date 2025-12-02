import { Creditos } from "./Creditos"

export class Bonos {
    idBonos:number=0
    tipo_bono:string=""
    monto_bono:number=0
    fecha_aplicacion:Date=new Date(Date.now())
    creditos:Creditos=new Creditos();
    
}