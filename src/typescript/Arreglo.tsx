
export const Arreglo = () => {
    const sumarArreglo = (numeros: number[]): number => {
        return numeros.reduce((acumulador, valor) => acumulador + valor, 0);
    };

    const numeros = [1, 6, 3, 4, 14];
    const resultado = sumarArreglo(numeros);

    return (
        <div>
            <h3>Arreglo</h3>
            <span>La suma es: {resultado}</span>
        </div>
    )
};
