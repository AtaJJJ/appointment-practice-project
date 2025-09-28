import axios from "axios";
import { defineStore } from "pinia";

export const useAppointmentStore = defineStore("appointments", {
  state: () => ({
    appointments: [],
  }),
  actions: {
    async loadAllReservedTimes() {
      const response = await axios.get("http://localhost:3000/appointments");
      this.appointments = response.data;
    },

    getUserAppointments(userId) {
      return this.appointments.filter((a) => a.reservedBy === userId);
    },

    async reserve(appointmentId, userId) {
      const appointment = this.appointments.find((a) => a.id === appointmentId);

      if (appointment && !appointment.reservedBy) {
        appointment.reservedBy = userId;

        await axios.patch(
          `http://localhost:3000/appointments/${appointmentId}`,
          {
            reservedBy: userId,
          }
        );
      }
    },

    async cancel(appointmentId, userId) {
      // پیدا کردن تایم رزرو شده
      const appointment = this.appointments.find((a) => a.id === appointmentId);

      // مطمئن شدن که کاربر خودش رزرو کرده
      if (appointment && appointment.reservedBy === userId) {
        // بروزرسانی state لوکال
        appointment.reservedBy = null;

        // بروزرسانی سرور
        await axios.patch(
          `http://localhost:3000/appointments/${appointmentId}`,
          { reservedBy: null }
        );
      }
    },
  },
});
