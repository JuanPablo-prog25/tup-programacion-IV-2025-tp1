import express from "express";

const app = express();
const port = 3000;


app.use(express.json());

// Arreglo interno para guardar cálculos
const calculos = [];

// POST para realizar cálculo y guardar
app.post("/calculos", (req, res) => {
  const base = req.body.base;
  const altura = req.body.altura;

  //validacion
  if (
    isNaN(base) ||
    isNaN(altura) ||
    base <= 0 ||
    altura <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Base y altura deben ser números positivos",
    });
  }

  const perimetro = 2 * (base + altura);
  const superficie = base * altura;

  // guardar en el arreglo
  calculos.push({ base, altura, perimetro, superficie });

  res.status(201).json({
    success: true,
    data: { base, altura, perimetro, superficie },
  });
});

// GET para consultar todos los cálculos
app.get("/calculos", (req, res) => {
  const resultados = calculos.map((c) => {
    let tipo = "Rectángulo";
    if (c.base === c.altura) {
      tipo = "Cuadrado";
    }

    return {
      base: c.base,
      altura: c.altura,
      perimetro: c.perimetro,
      superficie: c.superficie,
      tipo: tipo,
    };
  });

  res.json({ success: true, data: resultados });
});

//borrar calculo
app.delete("/calculos/:index", (req, res) => {
  const index = parseInt(req.params.index);

  if (isNaN(index) || index < 0 || index >= calculos.length) {
    return res.status(404).json({
      success: false,
      message: "calculo no encontrado",
    });
  }

  const eliminado = calculos[index];
  calculos.splice(index, 1);

  res.json({ success: true, data: eliminado });
});


app.listen(port, () => {
  console.log(`API de cálculos funcionando en ${port}`);
});