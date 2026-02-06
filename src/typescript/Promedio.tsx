//4.Crear un arreglo con objetos "alumno" y sus propiedades son nombre, edad y calificaciones. 
// Luego, escribir una función que calcule el promedio de las calificaciones. 
interface Alumnos {
  nombre: string;
  edad: number;
  calificaciones: number[]; // ← corrección aquí
}

export const Promedio = () => {
  const alumnos: Alumnos[] = [
    {
      nombre: "Viviana",
      edad: 19,
      calificaciones: [10, 9, 8],
    },
    {
      nombre: "Wendy",
      edad: 20,
      calificaciones: [8, 7, 9],
    },
    {
      nombre: "Gerson",
      edad: 18,
      calificaciones: [9, 10, 8],
    },
  ];

  const calcularPromedio = (calificaciones: number[]): number => {
    const suma = calificaciones.reduce((total, nota) => total + nota, 0);
    return suma / calificaciones.length;
  };

  return (
    <div>
      <h3>Promedio de calificaciones</h3>
      {alumnos.map((alumno, index) => (
        <p key={index}>
          {alumno.nombre}: {calcularPromedio(alumno.calificaciones)}
        </p>
      ))}
    </div>
  );
};