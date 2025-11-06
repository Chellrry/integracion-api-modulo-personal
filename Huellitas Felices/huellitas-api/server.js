import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());


//personal del prototipo

const personal = [
  { id: 1, nombre: "Ana Pérez", cargo: "Fundadora", foto: "/imgs-rsc/personalA.png" },
  { id: 2, nombre: "María López", cargo: "Coordinadora", foto: "/imgs-rsc/personalB.png" },
  { id: 3, nombre: "Luis Gómez", cargo: "Veterinario", foto: "/imgs-rsc/personalC.png" },
  { id: 4, nombre: "Carla Ruiz", cargo: "Voluntaria", foto: "/imgs-rsc/personalD.png" }
];


app.get("/api/personal", (req, res) => {
  res.json(personal);
});


//endpoint individual del personal

app.get("/api/personal/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const persona = personal.find(p => p.id === id);
  if (persona) {
    res.json(persona);
  } else {
    res.status(404).json({ error: "Personal no encontrado" });
  }
});




//puerto del servidor backend

const PORT = 5000;
app.listen(PORT, () => console.log(`API en ejecución en http://localhost:${PORT}`));
