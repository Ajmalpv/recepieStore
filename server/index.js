require('dotenv').config()
const express = require('express')
const cors = require('cors')
require('./db/dbConnection')
const router=require('./Router/router')

const cookpediaServer = express()
cookpediaServer.use(cors())

cookpediaServer.use(express.json())
cookpediaServer.use(router)

const PORT = process.env.PORT || 3000
cookpediaServer.listen(PORT, () => {
    console.log(`cookpediaServer running  at ${PORT} and waiting for client request`);


})

cookpediaServer.get('/', (req, res) => {
    res.send(`<h1 >cookpediaServer running   and waiting for client request </h1>`)
})