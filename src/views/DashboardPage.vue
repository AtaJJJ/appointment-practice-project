<template>
  <section class="container">
    <h1>Your Dashboard</h1>
    <div class="flex flex-col gap-5 p-11 bg-sky-100 rounded-3xl">
      <p class="font-bold text-gray-500">No turn has been recorded.</p>
      <ul  >
        <li v-for="a in myAppointments" :key="a.id" class="bg-sky-200 pl-3 rounded" >{{ a.date }} - {{ a.time }} <button class="bg-green-600 hover:bg-green-700 active:bg-green-800 px-3 py-1 rounded text-white" >
        Cancel
        </button></li>
      </ul>
      <div class="flex gap-4 mx-auto text-sky-800 font-bold">
        <router-link   to="/booking">Booking Page</router-link   to="/booking">
      <button @click="handleLogout">Log out</button>



      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
 import { useAppointmentStore } from '../store/appointments';
import { useUserStore } from '../store/user';
import { ref } from 'vue';
 import { useRouter } from 'vue-router'

 const router = useRouter()


const user = useUserStore()

 const appointmentStore = useAppointmentStore()
 const myAppointments = ref([])

onMounted(async () => {
  await appointmentStore.loadAllReservedTimes();
    myAppointments.value = appointmentStore.getUserAppointments(user.currentUser.id);
 
});

function handleLogout() {
  user.logout()         // خروج کاربر
  router.push('/log-in')  
}
</script>
