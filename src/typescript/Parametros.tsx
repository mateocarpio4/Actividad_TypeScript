//1.	Crear una función con parámetros que permita calcular el área de un cuadrado.

export const Parametros = () => {
    const multiplicar = (lado1: number, lado2 : number) : number=>{
        return lado1 * lado2;
    }


  return (
    <div>
        <h3>Parametros</h3>
        <span> El resultado del calculo del area del cuadrado es: {multiplicar(9, 10)} </span>
    </div>
  )
}

