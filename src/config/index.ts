

import dotenv from 'dotenv'
import { env } from 'process'
dotenv.config()

const config ={
     port: env.PORT as string,
}

export default config