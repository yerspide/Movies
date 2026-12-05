import Notifications from '@kyvg/vue3-notification'

export default defineNuxtPlugin(context => {
  context.vueApp.use(Notifications)
})
