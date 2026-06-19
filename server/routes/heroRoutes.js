const express = require("express");

const Hero = require("../models/Hero");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const hero = await Hero.create(req.body);

    res.status(201).json(hero);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const hero = await Hero.find();

    res.json(hero);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const hero = await Hero.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(hero);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;