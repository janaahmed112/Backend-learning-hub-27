import express, { Application,Request,Response } from "express";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";
import { swaggerSpec } from "./docs/swagger";
import { logger } from "./middleware/logger";
import authRouter from "./routes/auth.routes";
import treasureRouter from "./routes/treasure.routes";

const app: Application = express();
dotenv.config();

// TODO: register express.json()
// TODO: register logger middleware
// TODO: GET /health  -> 200 { status: "ok" }
// TODO: mount authRouter on "/auth"
// TODO: mount treasureRouter on "/treasures"
// TODO: mount swagger UI on "/api-docs"
app.use(express.json())

app.use(logger)

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec))

app.use("/auth", authRouter);
app.use("/treasures", treasureRouter);


export default app;
