import 'dotenv/config'
import express from 'express';

const app=express();
const PORT=process.env.PORT ?? 3000;

app.use(express.json());

app.listen(PORT,()=>{
    console.info(`El servooidor esta corriendo en http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.json({
    message: 'API para la tarea modulo6 tarea1',
  });
});


const estudiantes = [
  { id: 1, nombre: "Alejandro García", correo: "alejandro.garcia@email.com", nota: 8.5 },
  { id: 2, nombre: "Beatriz López", correo: "b.lopez99@email.com", nota: 9.2 },
  { id: 3, nombre: "Carlos Mendoza", correo: "mendoza.carlos@email.com", nota: 7.8 },
  { id: 4, nombre: "Diana Martínez", correo: "diana.mtz@email.com", nota: 9.5 },
  { id: 5, nombre: "Eduardo Torres", correo: "e.torres.edu@email.com", nota: 6.4 },
  { id: 6, nombre: "Fernanda Ruiz", correo: "fer.ruiz.v@email.com", nota: 8.8 },
  { id: 7, nombre: "Gabriel Soto", correo: "g.soto_prof@email.com", nota: 7.3 },
  { id: 8, nombre: "Helena Castro", correo: "helena.castro@email.com", nota: 4.1 },
  { id: 9, nombre: "Iván Delgado", correo: "delgado.ivan@email.com", nota: 8.2 },
  { id: 10, nombre: "Julia Ortega", correo: "j.ortega.msn@email.com", nota: 9.7 },
  { id: 11, nombre: "Kevin Blanca", correo: "k.blanca88@email.com", nota: 5 },
  { id: 12, nombre: "Laura Méndez", correo: "laura.mendez@email.com", nota: 8.9 },
  { id: 13, nombre: "Mario Silva", correo: "silva.mario@email.com", nota: 7.5 },
  { id: 14, nombre: "Natalia Ríos", correo: "n.rios.academia@email.com", nota: 9.3 },
  { id: 15, nombre: "Oscar Peña", correo: "oscar.pena@email.com", nota: 3.5 },
  { id: 16, nombre: "Patricia Luna", correo: "p.luna.vance@email.com", nota: 8.6 },
  { id: 17, nombre: "Quique Jara", correo: "quique.jara@email.com", nota: 7 },
  { id: 18, nombre: "Rosa Valdés", correo: "r.valdes.g@email.com", nota: 9.4 },
  { id: 19, nombre: "Sergio Pardo", correo: "sergio.pardo@email.com", nota: 6.8 },
  { id: 20, nombre: "Teresa Vega", correo: "t.vega.solis@email.com", nota: 9 }
];


let idActual = 21;

//GET all


app.get('/estudiantes', (req, res) => {
  res.json(estudiantes);
});


//GET by ID

// Devuelve un alumno especifico por su ID
app.get('/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find((a) => a.id === Number(req.params.id));

  if (!estudiante) {
    return res.status(404).json({
      error: 'estudiante no encontrado',
    });
  }

  res.json(estudiante);
});

//POST

// Registrar un nuevo alumno
app.post('/estudiantes', (req, res) => {
  if (
    req.body === undefined ||
    req.body.nombre === undefined ||
    req.body.correo === undefined ||
    req.body.nota === undefined
    
  ) {
    return res.status(400).json({
      error:
        'Todos los campos son requeridos: nombre, correo, nota',
    });
  }

  const { nombre, correo, nota } = req.body;

  const nuevoEstudiante = {
    id: idActual++,
    nombre,
    correo,
    nota,
      };

  estudiantes.push(nuevoEstudiante);

  res.status(201).json({
    message: 'Estudiante registrado existosamente',
    estudiante: nuevoEstudiante,
  });
});

//PUT
 
// Reemplaza todos los datos de un alumno, requiere todos los campos
app.put('/estudiantes/:id', (req, res) => {
  if (req.body === undefined) {
    return res.status(400).json({
      error: 'El body no puede estar vacio',
    });
  }

  const estudiante = estudiantes.find((a) => a.id === Number(req.params.id));

  if (!estudiante) {
    return res.status(404).json({
      error: 'estudiante no encontrado',
    });
  }

  const { nombre, correo, nota } = req.body;

  estudiante.nombre = nombre;
  estudiante.correo = correo;
  estudiante.nota = nota;
 

  res.json({
    message: 'estudiante actualizado exitosamente',
    estudiante,
  });
});



//DELETE

// Elimina un estudiante por su id
app.delete('/estudiantes/:id', (req, res) => {
  const estudianteIndex = estudiantes.findIndex((a) => a.id === Number(req.params.id));

  if (estudianteIndex === -1) {
    return res.status(404).json({
      message: 'Estudiante no encontrado',
    });
  }

  estudiantes.splice(estudianteIndex, 1);

  res.status(204).send();
});

// Captura cualquier solicitud que no coincida con las rutas definidas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
  });
});