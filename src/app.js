import express from 'express'
import handlebars from 'express-handlebars'
import { fileURLToPath } from 'url'
import path from 'path'

const app = express()
const PORT = 8080
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.engine('handlebars', handlebars.engine())
app.set('views', path.join(__dirname + '/views'))
app.set('view engine', 'handlebars')
app.use(express.static(__dirname + '/views'))

app.get('/', (req,res) => {
    let testUser = {
        name: "Coder",
        last_name: "House"
    }

    res.render('index', testUser)
})

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})