import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/database.js";
import inventoryRoutes from "./routes/inventoryRoutes.js";


const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


//Routes
app.use("/inventory", inventoryRoutes);

sequelize.sync().then(()=>{
    const PORT = process.env.PORT || 4000;
    console.log("Database is connected");
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
})
