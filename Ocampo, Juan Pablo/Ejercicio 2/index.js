import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Arreglo interno para guardar alumnos
let alumnos = [];

// Función para calcular promedio
function calcularPromedio(notas) 
{
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return suma / notas.length;
}

// Función para determinar estado
function obtenerEstado(promedio) 
{
  if (promedio < 6) {
    return "Reprobado";
  }
  if (promedio < 8){
    return "Aprobado";

  } 
  return "Promocionado";
}

// POST para crear alumno
app.post("/alumnos", (req, res) => {
  const { nombre, notas } = req.body;

  // Validaciones
  if (!nombre || !Array.isArray(notas) || notas.length !== 3) {
    return res.status(400).json({success: false, message: "Debe enviar nombre y tres notas",});
  }

  if (alumnos.find((a) => a.nombre.toLowerCase() === nombre.toLowerCase())) {
    return res.status(400).json({success: false,message: "Ya existe un alumno con ese nombre",});
  }

  if (notas.some((n) => isNaN(n) || n < 0 || n > 10)) {
    return res.status(400).json({success: false,message: "Las notas deben ser números entre 0 y 10",});
  }

  alumnos.push({ nombre, notas });

  res.status(201).json({ success: true, data: { nombre, notas } });
});

// PUT para modificar notas de un alumno
app.put("/alumnos/:nombre", (req, res) => {
  const nombParam = req.params.nombre.toLowerCase();
  const { notas } = req.body;

  const alumno = alumnos.find((a) => a.nombre.toLowerCase() === nombParam);

  if (!alumno) {
    return res.status(404).json({success: false,message: "Alumno no encontrado",});
  }

  if (!Array.isArray(notas) || notas.length !== 3) {
    return res.status(400).json({success: false,message: "Deben ser tres notas",});
  }

  if (notas.some((n) => isNaN(n) || n < 0 || n > 10)) {
    return res.status(400).json({success: false,message: "Las notas deben ser números entre 0 y 10",});
  }

  alumno.notas = notas;

  res.json({ success: true, data: alumno });
});

// GET para consultar alumno por nombre
app.get("/alumnos/:nombre", (req, res) => {
  const nombParam = req.params.nombre.toLowerCase();
  const alumno = alumnos.find((a) => a.nombre.toLowerCase() === nombParam);

  if (!alumno) {
    return res.status(404).json({
      success: false,
      message: "Alumno no encontrado",
    });
  }

  const promedio = calcularPromedio(alumno.notas);
  const estado = obtenerEstado(promedio);

  res.json({
    success: true,
    data: {
      nombre: alumno.nombre,
      notas: alumno.notas,
      promedio: promedio.toFixed(2),
      estado,
    },
  });
});

// GET para consultar todos los alumnos
app.get("/alumnos", (req, res) => {
  const listado = alumnos.map((a) => {
    const promedio = calcularPromedio(a.notas);
    const estado = obtenerEstado(promedio);
    return {
      nombre: a.nombre,
      notas: a.notas,
      promedio: promedio.toFixed(2),
      estado,
    };
  });

  res.json({ success: true, data: listado });
});

// DELETE para eliminar alumno por nombre
app.delete("/alumnos/:nombre", (req, res) => {
  const nombreParam = req.params.nombre.toLowerCase();
  const alumno = alumnos.find((a) => a.nombre.toLowerCase() === nombreParam);

  if (!alumno) {
    return res.status(404).json({
      success: false,
      message: "Alumno no encontrado",
    });
  }

  alumnos = alumnos.filter((a) => a.nombre.toLowerCase() !== nombreParam);

  res.json({ success: true, data: alumno });
});

app.listen(port, () => {
  console.log(`API de alumnos funcionando en ${port}`);
});