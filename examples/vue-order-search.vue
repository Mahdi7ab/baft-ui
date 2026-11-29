<script setup lang="ts">
import { ref } from 'vue'
import { Button, FormField, Input } from '../baft-ui/vue'
import '../baft-ui/styles/vue.css'

const order = ref('')
const submitted = ref('')
</script>

<template>
  <form @submit.prevent="submitted = order">
    <FormField v-slot="field" label="شمارهٔ سفارش" hint="مثلاً ۱۰۲۴" required>
      <Input v-bind="field" v-model="order" name="order"
        inputmode="numeric" @input="submitted = ''" />
    </FormField>
    <Button type="submit">ثبت شماره</Button>
    <p role="status">{{ submitted && `شمارهٔ واردشده: ${submitted}` }}</p>
  </form>
</template>
