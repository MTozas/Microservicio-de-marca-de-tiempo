const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Ruta principal
app.get("/", (req, res) => {
  res.send("Timestamp Microservice - FreeCodeCamp");
});

// Ruta API para la fecha
app.get("/api/:date?", (req, res) => {
  let dateString = req.params.date;

  // Si no hay parámetro, usamos la fecha actual
  let date = dateString ? new Date(dateString) : new Date();

  // Si el parámetro es un número puro, lo interpretamos como Unix timestamp
  if (!dateString) {
    date = new Date();
  } else if (/^\d+$/.test(dateString)) {
    date = new Date(parseInt(dateString));
  }

  // Si la fecha no es válida
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
