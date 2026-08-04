
import express, { type Request, type Response } from 'express'

const app = express()

app.get('/', (req:Request, res:Response) => {
  // throw Error ("Server Is Dying")
  res.send('Hello World!')
})

export default app

