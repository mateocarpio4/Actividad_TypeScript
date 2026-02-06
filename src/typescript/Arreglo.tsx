//2.Desarrolle una función que reciba un arreglo como parámetro y como resultado retorne 
export const Arreglo = () => {

    function sumarArreglo(numeros: number[]): number {
    let suma = 0;

    for (let i = 0; i < numeros.length; i++) {
        suma += numeros[i];
    }

    return suma;
  }

    const valores: number[] = [4, 8, 12, 16, 20];
    const resultado = sumarArreglo(valores);

  return (
    <div>
      <h3>Arreglo</h3>
      <span>Valores del arreglo: {valores.join(", ")}</span>
      <p>Suma del arreglo: {resultado}</p>
    </div>
  );
};
