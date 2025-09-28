import { defineStore } from "pinia";
import axios from "axios";

export const useUserStore = defineStore("user", {
  state: () => ({
    currentUser: null,
    signedUp: false,
  }),
  actions: {
    signUp(user) {
      this.signedUp = true;       
    },
    async login(email, password) {
      try {
        const response = await axios.get("http://localhost:3000/users", {
          params: {
            email,
            password,
          },
        });
        if (response.data.length > 0) {
          this.currentUser = response.data[0];

          return true;
        } else {
          return false;
        }
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    logout() {
      this.currentUser = null;
    },
  },
});
