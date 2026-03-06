<template>
  <div>
    <h1>Edit Event</h1>
    <form v-on:submit.prevent="editEvent" v-if="event">
      <p>Title: <input type="text" v-model="event.title" required /></p>
      <p>Detail: <textarea v-model="event.detail" required></textarea></p>
      <p>
        <button type="submit">Update</button>
        <button type="button" v-on:click="navigateTo('/events')">Back</button>
      </p>
    </form>
    <div v-else>
      <p>Loading data...</p>
    </div>
  </div>
</template>

<script>
// แก้ไข Path จาก @ เป็น ../../ เพื่อให้ Vite หาไฟล์เจอแน่นอน
import EventsService from "../../services/EventsService";

export default {
  data() {
    return {
      event: {
        title: "",
        detail: ""
      }
    };
  },
  methods: {
    async editEvent() {
      try {
        await EventsService.put(this.event);
        this.$router.push({ name: "events" });
      } catch (err) {
        console.log(err);
      }
    },
    navigateTo(route) {
      this.$router.push(route);
    }
  },
  async created() {
    try {
      // ดึง ID จาก URL มาใช้เรียกข้อมูลเดิมมาโชว์ในฟอร์ม
      let eventId = this.$route.params.eventId;
      this.event = (await EventsService.show(eventId)).data;
    } catch (err) {
      console.log(err);
    }
  }
};
</script>