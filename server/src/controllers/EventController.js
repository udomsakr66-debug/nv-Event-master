const { Event } = require('../models')

module.exports = {
  // 1. ดึงรายการทั้งหมด
  async index (req, res) {
    try {
      const events = await Event.findAll()
      res.send(events)
    } catch (err) {
      res.status(500).send({
        error: 'The events information was incorrect'
      })
    }
  },

  // 2. สร้างข้อมูลใหม่
  async create (req, res) {
    try {
      // มั่นใจว่าใน req.body มี title และ detail ส่งมา
      const event = await Event.create(req.body)
      res.send(event.toJSON())
    } catch (err) {
      console.log(err) // เพิ่มบรรทัดนี้เพื่อดู Error จริงใน Terminal Server
      res.status(500).send({
        error: 'Create event incorrect - check if database column exists'
      })
    }
  },

  // 3. แก้ไขข้อมูล
  async put (req, res) {
    try {
      await Event.update(req.body, {
        where: {
          id: req.params.eventId
        }
      })
      res.send(req.body)
    } catch (err) {
      res.status(500).send({
        error: 'Update event incorrect'
      })
    }
  },

  // 4. ลบข้อมูล
  async remove (req, res) {
    try {
      const event = await Event.findByPk(req.params.eventId)

      if (!event) {
        return res.status(403).send({
          error: 'The event information was incorrect'
        })
      }

      await event.destroy()
      res.send(event)
    } catch (err) {
      res.status(500).send({
        error: 'The event information was incorrect'
      })
    }
  },

  // 5. ดึงข้อมูลรายตัว (ใช้แสดงหน้า ShowEvent)
  async show (req, res) {
    try {
      // ใช้ findByPk จะเสถียรกว่าสำหรับการหาด้วย ID
      const event = await Event.findByPk(req.params.eventId)
      if (!event) {
        return res.status(404).send({ error: 'Event not found' })
      }
      res.send(event)
    } catch (err) {
      res.status(500).send({
        error: 'The event information was incorrect'
      })
    }
  }
}