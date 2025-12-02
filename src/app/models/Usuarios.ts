export class Usuarios{
    idUsuarios:number=0
    nombres:string=""
    apellidos:string=""
    dni:number=0
    fecha_nacimiento:Date=new Date(Date.now())
    estado_civil:string=""
    ingreso_mensual:number=0
    telefono:number=0
    correo:string=""
    direccion:string=""
    distrito:string=""
    provincia:string=""
    fecha_registro:Date=new Date(Date.now())
    enabled:boolean=false
    username:string=""
    password:string=""
    aplicaBonoIntegrador:boolean=false
}