//3.Del siguiente arreglo devolver un nuevo arreglo con los valores divididos para 5.
//const arreglo = [5,10,15,20,25,30,35,40,45,50]

export const Dividido = () => {
    const arreglo: number[] = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

    // Nuevo arreglo usando map
    const arregloDividido = arreglo.map(numero => numero / 5);

    return (
    <div>
        <h3>Dividido</h3>
        <p>Arreglo original:</p>
        <p>{arreglo.join(", ")}</p>
        <p>Arreglo dividido para 5:</p>
        <p>{arregloDividido.join(", ")}</p>
    </div>
    );
};


