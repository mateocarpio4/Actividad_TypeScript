//Empleado el hook useState crear un acumulador de 5. Se debe visualizar el valor del acumular y dos botones (incrementar - disminuir)

import { useState } from "react"

//Componentes React
export const Acum5 = () => {
    //hook useState: permite cambiar el estado(Valor) de variabkes, arreglos, objetos, componentes
    const [contador, setContador] = useState <number> (0);

    //definir una funcion q va a trabajar con setContador para actualizar el estado del contador
    const cambiarContador = (numero: number): void =>{
        setContador (contador + numero);
    }

    const cambioAcumulador = (numero: number): void =>{
        setContador (contador - numero);
    }

    return (
        <div>
            <h3>Contador: <small>{contador}</small></h3>
            <button className="btn btn-primary" onClick={() => cambioAcumulador(5)} > -5 </button>
            &nbsp;
            <button className="btn btn-primary" onClick={() => cambiarContador(5)}> +5 </button>
        </div>
    )
}







