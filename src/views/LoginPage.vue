<template>
  <FormWrapper
    v-model:name="name"
    v-model:email="email"
    v-model:password="password"
    :nameError="nameError"
    :emailError="emailError"
    :passwordError="passwordError"
    :formError="formError"
    :signUp="submitForm"
    title="Log In"
    suggestionText="don't have account?"
    :showNameInput="false"
  />
</template>

<script setup>
import { useForm } from "../composables/useForm";
import FormWrapper from "../components/FormWrapper.vue";

const {
  name,
  email,
  password,
  nameError,
  emailError,
  passwordError,
  formError,
  submitForm,
} = useForm({ requireName: false });
</script>
