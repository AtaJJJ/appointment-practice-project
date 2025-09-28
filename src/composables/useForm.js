import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { useUserStore } from "../store/user";

export function useForm({ requireName = false } = {}) {
  const router = useRouter();

  const name = ref("");
  const email = ref("");
  const password = ref("");

  const nameError = ref("");
  const emailError = ref("");
  const passwordError = ref("");
  const formError = ref("");

  const userStore = useUserStore();

  function validateForm() {
    let isValid = true;

    if (requireName) {
      if (!name.value.trim()) {
        nameError.value = "Name cannot be empty";
        isValid = false;
      } else {
        nameError.value = "";
      }

      if (!password.value.trim() || password.value.length < 6) {
        passwordError.value = "Password must be at least 6 characters";
        isValid = false;
      } else {
        passwordError.value = "";
      }
    } else {
      if (!password.value.trim()) {
        passwordError.value = "Password cannot be empty";
        isValid = false;
      } else {
        passwordError.value = "";
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      emailError.value = "Email cannot be empty";
      isValid = false;
    } else if (!emailPattern.test(email.value)) {
      emailError.value = "Invalid email format";
      isValid = false;
    } else {
      emailError.value = "";
    }

    return isValid;
  }

  async function submitForm() {
    if (!validateForm()) return false;

    try {
      if (requireName) {
        const existing = await axios.get("http://localhost:3000/users", {
          params: { email: email.value },
        });

        if (existing.data.length > 0) {
          emailError.value = "This email is already registered!";
          return false;
        }

        await axios.post("http://localhost:3000/users", {
          name: name.value,
          email: email.value,
          password: password.value,
        });

        alert("Sign up successful!");

        router.push("/log-in");
      } else {
        // const response = await axios.get("http://localhost:3000/users", {
        //   params: { email: email.value, password: password.value },
        // });

        // if (response.data.length === 0) {
        //   formError.value = "Invalid email or password";
        //   return false;
        // }

        const success = await userStore.login(email.value, password.value);

        if (!success) {
          formError.value = "Invalid email or password";
          return false;
        }
        alert("Login successful!");
        // const token = existing.data.token;
        router.push("/dashboard");
      }

      return true;
    } catch (error) {
      formError.value = requireName ? "Sign up failed!" : "Login failed!";
      return false;
    }
  }

  return {
    name,
    email,
    password,
    nameError,
    emailError,
    passwordError,
    formError,
    submitForm,
  };
}
