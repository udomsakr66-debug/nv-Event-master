const express = require('express')
const cors = require('cors')
const { sequelize } = require('./models')
const config = require('./config/config')

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
// กำหนดให้ folder 'public' เป็น static resource ที่เข้าถึงได้ผ่าน path '/assets'
app.use('/assets', express.static('public'))

require('./userPassport')
// --- Routes Section ---
require('./routes')(app)

// --- Server Startup Section ---
const port = config.port

// แก้ไขจาก false เป็น true เพื่อล้างตารางและเพิ่มคอลัมน์ detail เข้าไปในฐานข้อมูล
sequelize.sync({ force: true })
    .then(() => {
        app.listen(port, '0.0.0.0', () => {
            console.log('Server running on port ' + port)
            console.log('Database synced with { force: true } - Columns updated!')
        })
    })