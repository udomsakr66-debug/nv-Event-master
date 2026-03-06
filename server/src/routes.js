const isAuthenController = require('./controllers/isAuthenController')
const UserController = require('./controllers/UserController')
const UserAuthenController = require('./controllers/UserAuthenController')
const BlogController = require('./controllers/BlogController')
const UploadController = require('./controllers/UploadController')
const EventController = require('./controllers/EventController')
const fileUploadMiddleware = require('./middleware/fileUpload') // Import Middleware

module.exports = (app) => {
  /* -----------------------------------------------------------
     USER & AUTHENTICATION ROUTES
  ----------------------------------------------------------- */
  app.get('/users', isAuthenController, UserController.index)
  app.post('/user', UserController.create)
  app.put('/user/:userId', UserController.put)
  app.delete('/user/:userId', UserController.remove)
  app.get('/user/:userId', UserController.show)
  
  app.post('/login', UserAuthenController.login)
  app.post('/register', UserAuthenController.register)

  /* -----------------------------------------------------------
     BLOG ROUTES
  ----------------------------------------------------------- */
  app.get('/blogs', BlogController.index)
  app.post('/blog', BlogController.create)
  app.get('/blog/:blogId', BlogController.show)
  app.put('/blog/:blogId', BlogController.put)
  app.delete('/blog/:blogId', BlogController.remove)

  /* -----------------------------------------------------------
     UPLOAD & FILE MANAGEMENT ROUTES
  ----------------------------------------------------------- */
  // เรียก middleware ก่อน -> ถ้าผ่าน -> เรียก controller
  app.post('/upload', fileUploadMiddleware, UploadController.upload)
  app.post('/upload/delete', UploadController.deleteFile)

  /* -----------------------------------------------------------
     EVENT ROUTES (โครงการ nv-Event)
  ----------------------------------------------------------- */
  // ดึงข้อมูลกิจกรรมทั้งหมด
  app.get('/events', EventController.index)
  
  // สร้างกิจกรรมใหม่ (ส่ง: title, detail, location, date, organizer)
  app.post('/event', EventController.create)
  
  // ดึงข้อมูลกิจกรรมรายตัวตาม ID
  app.get('/event/:eventId', EventController.show)
  
  // อัปเดตข้อมูลกิจกรรม
  app.put('/event/:eventId', EventController.put)
  
  // ลบกิจกรรม
  app.delete('/event/:eventId', EventController.remove)
}