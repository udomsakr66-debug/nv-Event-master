<template>
  <div>
    <h2>Get all events</h2>
    <h4>จำนวน event: {{ events.length }}</h4>
    <p><button v-on:click="navigateTo('/event/create')">สร้าง event</button></p>
    
    <div v-for="event in events" v-bind:key="event.id">
      <p>ID: {{ event.id }}</p>
      <p>Title: {{ event.title }}</p>
      <p>
        <button v-on:click="navigateTo('/event/' + event.id)">ดูข้อมูล</button>
        <button v-on:click="navigateTo('/event/edit/' + event.id)">แก้ไข</button>
        <button v-on:click="deleteEvent(event)">ลบข้อมูล</button>
      </p>
      <hr>
    </div>
  </div>
</template>

<script>
// เปลี่ยน @ เป็น ../../ เพื่อเจาะจงโฟลเดอร์ services ให้ Vite หาเจอ
import EventsService from "../../services/EventsService";

export default {
  data() {
    return {
      events: []
    };
  },
  async created() {
    this.refreshData();
  },
  methods: {
    navigateTo(route) {
      this.$router.push(route);
    },
    async deleteEvent(event) {
      let result = confirm("Want to delete?");
      if (result) {
        try {
          await EventsService.delete(event);
          this.refreshData();
        } catch (err) {
          console.log(err);
        }
      }
    },
    async refreshData() {
      try {
        const response = await EventsService.index();
        this.events = response.data;
      } catch (err) {
        console.log(err);
      }
    }
  }
};
</script>