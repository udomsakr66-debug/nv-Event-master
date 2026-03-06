module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define('Event', {
    title: DataTypes.STRING,      // ชื่อเรื่อง
    detail: DataTypes.TEXT,        // คำอธิบาย
    location: DataTypes.STRING,    // สถานที่
    date: DataTypes.DATEONLY,      // วันที่
    organizer: DataTypes.STRING    // ผู้จัด
  })
  return Event
}