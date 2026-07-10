const express = require("express");
const router = express.Router();
const veiculoController = require("../controllers/veiculoController");

router.post("/", veiculoController.createVeiculo);
router.get("/", veiculoController.getAllVeiculos);
router.get("/:id", veiculoController.getVeiculoById);
router.put("/:id", veiculoController.updateVeiculo);
router.delete("/:id", veiculoController.deleteVeiculo);

module.exports = router;
