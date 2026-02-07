export const Funciones = () => {
    const areaCuadrado = (lado: number): number => {
        return lado * lado;
    }
    return (
        <div>
            <h3>Area de Cuadrado</h3>
           <span>El área del cuadrado es: {areaCuadrado(8)}</span>
        </div>
    )
};