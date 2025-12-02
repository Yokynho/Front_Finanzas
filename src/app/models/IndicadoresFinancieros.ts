import { Creditos } from "./Creditos"

export class IndicadoresFinancieros {
    idIndicadoresFinancieros:number=0
    van:number=0
    tir:number=0
    tcea:number=0
    trea:number=0
    duracion:number=0
    duracion_modificada:number=0
    fecha_calculo:Date=new Date(Date.now())
    creditos:Creditos=new Creditos()
}