import { Acum5 } from "./typescript/Acum5";
import { Arreglo } from "./typescript/Arreglo";
import { Dividido } from "./typescript/Dividido";
import { Parametros } from "./typescript/Parametros";
import { Promedio } from "./typescript/Promedio";


//componentes  react-> rafc + enter
const App = () => {
  return (
    <div className="mt-2">
      <h1> Activdad-TypeScript </h1>
      <hr/>
      <Parametros/>
      <hr />
      <Arreglo/>
      <hr />
      <Dividido/>
      <hr />
      <Promedio/>
      <hr />
      <Acum5/>
    </div>
  )
}

export default App;

