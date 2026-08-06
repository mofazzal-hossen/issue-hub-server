
import express, { type Request, type Response } from 'express'
import router from "./app/routes";
import { globalErrorHandler } from './app/middleware/globalErrorHandler';
const app = express()
app.use(express.json());
app.use(globalErrorHandler);




app.use("/api", router);
app.get('/', (req:Request, res:Response) => {
  // throw Error ("Server Is Dying")
  res.send('Hello World!')
})

export default app

