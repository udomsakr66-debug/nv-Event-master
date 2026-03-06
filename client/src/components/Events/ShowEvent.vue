<template>
  <div>
    <h1>Show Event</h1>
    <div v-if="event">
      <p><b>ID:</b> {{ event.id }}</p>
      <p><b>ชื่อเรื่อง (Title):</b> {{ event.title }}</p>
      <p><b>คำอธิบาย (Detail):</b> {{ event.detail }}</p>
      
      <p><b>สถานที่ (Location):</b> {{ event.location || 'ไม่ได้ระบุ' }}</p>
      <p><b>วันที่ (Date):</b> {{ event.date || 'ไม่ได้ระบุ' }}</p>
      <p><b>ผู้จัด (Organizer):</b> {{ event.organizer || 'ไม่ได้ระบุ' }}</p>
    </div>
    
    <div v-else>
      <p>Loading...</p>
    </div>
    
    <p>
      <button v-on:click="navigateTo('/events')">Back</button>
      <button v-on:click="navigateTo('/event/edit/' + event.id)" v-if="event">Edit</button>
    </p>
  </div>
</template>

<script>
import EventsService from "../../services/EventsService";

export default {
  data() {
    return {
      event: null
    };
  },
  async created() {
    try {
      let eventId = this.$route.params.eventId;
      this.event = (await EventsService.show(eventId)).data;
    } catch (err) {
      console.log(err);
    }
  },
  methods: {
    navigateTo(route) {
      this.$router.push(route);
    }
  }
};
</script>