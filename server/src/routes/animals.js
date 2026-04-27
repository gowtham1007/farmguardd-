const express = require("express");
const router = express.Router();

const animalController = require("../controllers/animalController");

router.get("/", animalController.getAnimals);
router.get("/:id", animalController.getAnimalById);
router.post("/", animalController.createAnimal);

module.exports = router;
