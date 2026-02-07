import { useState } from "react"

export const Contador = () => {
    //hook useState: permite cambiar el estado (valor) de variables, objetos y componentes funcionales
    const [contador, setContador] = useState<number>(25);

//Funcion para cambiar el estado del contador
const cambiarContador = (numero:number): void => {
    //Funcion del hook useState para modificar el valor del contador
    setContador(contador + numero);
}




    return (
        <div>
            <h3>Contador: <small>{contador}</small></h3>
            <button className="btn btn-primay"
            onClick={() => cambiarContador(5)}>+5</button>
            &nbsp;
            <button className="btn btn-primay"
            onClick={() => cambiarContador(-5)}>-5</button>
        </div>
    )
}

