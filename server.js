const express = require("express");
const cors = require("cors");
const path = require("path");

const clienteRoutes = require("./backend/routes/clienteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", clienteRoutes);

app.use(express.static(path.join(__dirname, "frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

app.listen(3000, () => {
    console.log("Servidor iniciado na porta 3000");
});
