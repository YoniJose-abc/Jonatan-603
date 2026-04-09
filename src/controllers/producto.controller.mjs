// librerías
import express from "express";

// servicio
import productoService from "../services/producto.service.mjs";

const router = express.Router();

// Obtener registros
function obtenerRegistros(req, res, next) {
  productoService.obtenerRegistros()
    .then((registros) => res.json(registros))
    .catch((err) => next(err));
}

// Crear registro
function crearRegistros(req, res, next) {
  const { nombre } = req.body;

  productoService.crearRegistro(nombre)
    .then(() => {
      res.status(201).json({ mensaje: "Producto registrado correctamente." });
    })
    .catch((err) => next(err));
}

// Editar registro
function editarRegistros(req, res, next) {
  const { id, nombre } = req.body;

  productoService.editarRegistro(id, nombre)
    .then(() => {
      res.status(200).json({ mensaje: "Producto editado correctamente." });
    })
    .catch((err) => next(err));
}

// Eliminar registro
function eliminarRegistros(req, res, next) {
  const { id } = req.params;

  productoService.eliminarRegistro(id)
    .then(() => {
      res.status(200).json({ mensaje: "Producto eliminado correctamente." });
    })
    .catch((err) => next(err));
}

// Rutas
router.get("/", obtenerRegistros);
router.post("/", crearRegistros);
router.put("/", editarRegistros);
router.delete("/:id", eliminarRegistros);

export default router;