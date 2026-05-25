const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Simulación de Base de Datos para el proyecto formativo
let citas = [
    { id: 1, cliente: "William Rios", abogado: "Dr. Casas", fecha: "2026-05-20", hora: "10:00 AM", estado: "Confirmada" },
    { id: 2, cliente: "Juan Perez", abogado: "Dra. Soto", fecha: "2026-05-25", hora: "02:00 PM", estado: "Pendiente" }
];

/**
 * 1. OBTENER TODAS LAS CITAS (READ)
 * Endpoint: GET /api/citas
 */
app.get('/api/citas', (req, res) => {
    res.json(citas);
});

/**
 * 2. CREAR UNA NUEVA CITA (CREATE)
 * Endpoint: POST /api/citas
 */
app.post('/api/citas', (req, res) => {
    const nuevaCita = {
        id: citas.length + 1,
        cliente: req.body.cliente,
        abogado: req.body.abogado,
        fecha: req.body.fecha,
        hora: req.body.hora,
        estado: "Pendiente"
    };
    citas.push(nuevaCita);
    res.status(201).json(nuevaCita);
});

/**
 * 3. ACTUALIZAR ESTADO DE CITA (UPDATE)
 * Endpoint: PUT /api/citas/:id
 */
app.put('/api/citas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const cita = citas.find(c => c.id === id);
    if (cita) {
        cita.estado = req.body.estado || cita.estado;
        res.json({ mensaje: "Cita actualizada", cita });
    } else {
        res.status(404).json({ error: "Cita no encontrada" });
    }
});

/**
 * 4. ELIMINAR CITA (DELETE)
 * Endpoint: DELETE /api/citas/:id
 */
app.delete('/api/citas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = citas.findIndex(c => c.id === id);
    if (index !== -1) {
        citas.splice(index, 1);
        res.json({ mensaje: "Cita eliminada correctamente" });
    } else {
        res.status(404).json({ error: "Cita no encontrada" });
    }
});

app.listen(PORT, () => {
    console.log(`API LegalAgenCit Proyectos corriendo en http://localhost:${PORT}`);
});