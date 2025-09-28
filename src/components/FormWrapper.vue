<template>
  <section class="container">
    <h1 class="">{{ title }}</h1>
    <form
      action=""
      class="form flex flex-col gap-5 p-11 bg-sky-100 rounded-3xl"
      @submit.prevent="signUp"
    >
 <input
        type="text"
        placeholder="Enter Name" 
        class="input"
        :value="name"
        @input="emit('update:name', $event.target.value)"
        v-if="showNameInput"
      />
      <p v-if="nameError" class="text-red-500">{{ nameError }}</p>

      <input
        type="email"
        placeholder="Enter Email"
        class="input"
        :value="email"
        @input="emit('update:email', $event.target.value)"
      />
      <p v-if="emailError" class="text-red-500">{{ emailError }}</p>

      <input       
        type="password"
        placeholder="Enter Password"
        class="input"
        :value="password"
        @input="emit('update:password', $event.target.value)"
      />
      <p v-if="passwordError" class="text-red-500">{{ passwordError }}</p>

      <button
        class="px-4 py-3 bg-sky-500 text-white font-bold rounded-sm hover:bg-sky-600 active:bg-sky-700 transition-all duration-300"
        type="submit"
      >
        {{ title }}
      </button>

     </form>
    <p v-if="formError" class="text-red-500">{{ formError }}</p>

    <p class="mt-4 text-md">
      {{ suggestionText }}
      <router-link
        to="/sign-up"
        class="text-blue-500 hover:underline"
        v-if="title === 'Log In'"
      >
        Sign Up
      </router-link>
      <router-link to="/log-in" class="text-blue-500 hover:underline" v-else
        >Log In</router-link
      >
    </p>
  </section>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";
import { ErrorMessage, Field, Form } from "vee-validate";

defineProps({
  signUp: Function,
  name: String,
  email: String,
  password: String,
  nameError: String,
  emailError: String,
  passwordError: String,
   formError: String, 
  title: String,
  suggestionText: String,
  showNameInput: Boolean,
});

const emit = defineEmits(["update:name", "update:email", "update:password"]);
</script>
