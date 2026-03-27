import express from "express";   
import albumsRoutes from "./routes/albums.js";

const app = express();  
const PORT = 3000;

app.use(express.json())
app.use("/api/albums", albumsRoutes);

app.listen(PORT, () => {
  console.log(`Server runs on port ${PORT}`);
});