<template>
  <section class="container mx-auto">
    <h1>Appointment Booking</h1>
    <div class="p-11 bg-sky-100 rounded-3xl flex flex-col items-center">
    
      <ul class="flex flex-col gap-2">
        <li
          v-for="a in appointmentStore.appointments"
          :key="a.id"
          class="bg-sky-200 p-2 rounded-lg flex flex-row justify-between gap-3"
        >
          {{ a.date }} - {{ a.time }}

          <button
            :class="`${
              a.reservedBy
                ? 'bg-green-600/60 '
                : 'bg-green-600 hover:bg-green-700 active:bg-green-800 transition-all duration-200'
            } text-white bg-green-600 px-3 py-1 rounded`"
            :disabled="a.reservedBy"
            @click="
              () => {
                appointmentStore.reserve(a.id,user.currentUser.id);
              }
            "
          >
            Reservation
          </button>
        </li>
      </ul>
      <router-link to="/dashboard" class="text-sky-800 font-bold"
        >Dashboard Page</router-link
      >
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";
import { useAppointmentStore } from "../store/appointments";
import { useUserStore } from "../store/user";

 

const appointmentStore = useAppointmentStore();
const user = useUserStore();
onMounted(async () => {
  await appointmentStore.loadAllReservedTimes();
});
</script>
