const express = require("express");
const router = express.Router();

const {
  generateStudyMaterial,
} = require("../controllers/study.controller");

router.post("/generate", generateStudyMaterial);

module.exports = router;