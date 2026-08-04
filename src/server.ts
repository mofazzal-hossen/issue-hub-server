import app from "./app"
import config from "./config"
import { initDB } from "./db"

const main = async () => {

    // console.log(config.database)
    initDB()
    app.listen(config.port, () => {
        console.log(`server is raining ${config.port}`)
    })
}

main()