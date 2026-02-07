export const Arreglo2 = () => {
    const arreglo = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

    const nuevoArreglo = arreglo.map(valor => valor / 5);

    return (
        <div>
            <h3>Resultado dividido para 5</h3>
            <span>{nuevoArreglo.join(", ")}</span>
        </div>
    )
};
