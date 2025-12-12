import express from "express";
import router from "./routes/index";
import { logger } from "./middleware/logger";
import { errorHandler } from "./middleware/errorHandler";
import swaggerDocs from "./utils/swagger";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use("/api", router);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Listening on port ${port}...`);
  swaggerDocs(app, Number(port));
});
