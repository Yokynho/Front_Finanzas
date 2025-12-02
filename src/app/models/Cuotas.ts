import { Creditos } from "./Creditos"

export class Cuotas {
    idCuotas:number=0
    numeroCuota:number=0
    tep:number=0
    plazo_gracia:string=""
    saldo_inicial:number=0
    interes:number=0
    cuota:number=0
    amortizacion:number=0
    seguros:number=0
    seguro_riesgo:number=0
    comision_periodica:number=0
    portes:number=0
    gastos_admin:number=0
    saldo_final:number=0
    flujo:number=0
    van:number=0
    tir:number=0
    tcea:number=0
    creditos:Creditos=new Creditos()
}