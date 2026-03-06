<template>
  <div>
    <h1>Create Event</h1>
    <form v-on:submit.prevent="createEvent">
      <p>ชื่อเรื่อง: <input type="text" v-model="event.title" required /></p>
      <p>คำอธิบาย: <textarea v-model="event.detail" required></textarea></p>
      <p>สถานที่: <input type="text" v-model="event.location" required /></p>
      <p>วันที่: <input type="date" v-model="event.date" required /></p>
      <p>ผู้จัด: <input type="text" v-model="event.organizer" required /></p>
      <p>
        <button type="submit">Create</button>
        <button type="button" v-on:click="navigateTo('/events')">Back</button>
      </p>
    </form>
  </div>
</template>

<script>
import EventsService from "../../services/EventsService";
export default {
  data() {
    return {
      event: {
        title: "",
        detail: "",
        location: "",
        date: "",
        organizer: ""
      }
    };
  },
  methods: {
    async createEvent() {
      try {
        await EventsService.post(this.event);
        this.$router.push({ name: "events" });
      } catch (err) { console.log(err); }
    },
    navigateTo(route) { this.$router.push(route); }
  }
};
</script>