import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

// Arreglo para guardar tareas
let tareas = [];

// POST para crear tarea
app.post("/tareas", (req, res) => {
  const { nombre, completada } = req.body;

  // Validaciones
  if (!nombre || (completada !== true && completada !== false)
) {
    return res.status(400).json({success: false,
        message: "debe tener nombre y si fue completada o no",
    });
  }

  if (tareas.find((t) => t.nombre.toLowerCase() === nombre.toLowerCase())) {
    return res.status(400).json({success: false,message: "Ya existe una tarea con ese nombre",});
  }

  tareas.push({ nombre, completada });

  res.status(201).json({ success: true, data: { nombre, completada } });
});

// GET para consultar todas las tareas con filtro
app.get("/tareas", (req, res) => {
  const filtro = req.query.completada;

  let resultado = [...tareas];

  if (filtro !== undefined) {
    if (filtro !== "true" && filtro !== "false") {
      return res.status(400).json({success: false,message: "El filtro completo tiene que ser true o false",});
    }

    const valorBool = filtro === "true";
    resultado = resultado.filter((t) => t.completada === valorBool);
  }

  res.json({ success: true, data: resultado });
});

// PUT para modificar estado de una tarea
app.put("/tareas/:nombre", (req, res) => {
  const nombParam = req.params.nombre.toLowerCase();
  const { completada } = req.body;

  const tarea = tareas.find((t) => t.nombre.toLowerCase() === nombParam);

  if (!tarea) {
    return res.status(404).json({success: false,message: "tarea no existente",});
  }

  if (completada !== true && completada !== false) {
    return res.status(400).json({success: false,
      message: "Debe enviar el estado completada como true o false",
    });
  }

  tarea.completada = completada;

  res.json({ success: true, data: tarea });
});

// DELETE para eliminar tarea por nombre
app.delete("/tareas/:nombre", (req, res) => {
  const nombParam = req.params.nombre.toLowerCase();
  const tarea = tareas.find((t) => t.nombre.toLowerCase() === nombParam);

  if (!tarea) {
    return res.status(404).json({
      success: false,
      message: "tarea no existente",
    });
  }

  tareas = tareas.filter((t) => t.nombre.toLowerCase() !== nombParam);

  res.json({ success: true, data: tarea });
});

app.listen(port, () => {
  console.log(`API funcionando en ${port}`);
});