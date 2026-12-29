<template>
  <UCard>
    <UForm class="space-y-4" :schema="schema" :state="formState" @submit="handleSubmit">
      <UFormField :label="$t('form.name')" name="name">
        <UInput v-model="formState.name" :placeholder="$t('form.nameHint')" class="w-full"/>
      </UFormField>
      <UFormField :label="$t('form.email')" name="email">
        <UInput v-model="formState.email" :placeholder="$t('form.emailHint')" class="w-full"/>
      </UFormField>
      <UFormField :label="$t('form.subject')" name="subject">
        <UInput v-model="formState.subject" :placeholder="$t('form.subjectHint')" class="w-full"/>
      </UFormField>
      <UFormField :label="$t('form.message')" name="message">
        <UTextarea v-model="formState.message" :placeholder="$t('form.messageHint')" :rows="5" class="w-full"/>
      </UFormField>
      <UButton :label="$t('form.send')" type="submit" :loading="loading" size="xl"/>
    </UForm>
  </UCard>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui';
import { z } from 'zod';
import emailjs from 'emailjs-com'

const formState = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const reset = () => {
  formState.value = {
    name: '',
  email: '',
  subject: '',
  message: ''
  }
}


const { t } = useI18n()
const schema = z.object({
  name: z.string().trim().min(1, t('form.nameError')),
  email: z.string().email(t('form.emailError')),
  subject: z.string().trim().min(1, t('form.subjectError')),
  message: z.string().trim().min(1, t('form.messageError'))
})

type Schema = z.output<typeof schema>

const loading = ref(false);
const toast = useToast()
// Form submission handler
const handleSubmit = async (e: FormSubmitEvent<Schema>) => {
  loading.value = true;
  const templateParams = {
    name: e.data.name,
    email: e.data.email,
    message: e.data.message,
    subject: e.data.subject,
    time: new Date().toDateString()
  }

  await emailjs.send('service_o6f13b7', 'template_xcxwewp', templateParams, 'vhhNnjQDO2_12TsYC')
  .then(() => {
    toast.add({
      title: t('form.sent'),
      description: t('form.sentText'),
      color: 'success'
    })
    reset()
  })
  .catch(() => {
    toast.add({
      title: t('form.failed'),
      description: t('form.failedText', { email: 'chaliukvladyslav@gmail.com' }),
      color: 'error'
    })
  })
  loading.value = false
};
</script>
