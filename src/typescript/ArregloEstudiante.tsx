import { useEffect, useState } from "react";

// Interface
interface Alumno {
    nombre: string;
    edad: number;
    calificacion: number;
}

export const ArregloEstudiante = () => {
    const [alumnos, setAlumnos] = useState<Alumno[]>([]);
    const [promedio, setPromedio] = useState<number>(0);

    useEffect(() => {
        const datos: Alumno[] = [
            { nombre: "Viviana", edad: 19, calificacion: 10 },
            { nombre: "Wendy", edad: 20, calificacion: 8 },
            { nombre: "Gerson", edad: 18, calificacion: 9 },
        ];

        setAlumnos(datos);

        const suma = datos.reduce(
            (acc, alumno) => acc + alumno.calificacion,
            0
        );
        setPromedio(suma / datos.length);
    }, []);

    return (
        <div>
            <h3>Lista de Estudiantes</h3>

            <table className="table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Edad</th>
                        <th>Calificación</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        alumnos.map((alumno) => (
                            <tr>
                                <td>{alumno.nombre}</td>
                                <td>{alumno.edad}</td>
                                <td>{alumno.calificacion}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            <h4>Promedio de calificaciones: {promedio}</h4>
        </div>
    );
};
