<template>
  <Dialog
    titleText="Error"
    @close="emit('close')"
  >
    <div class="error-dialog-content">
      {{ message }}
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import Dialog from "./Dialog.vue";

defineProps<{
  message: string;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();
</script>

<style lang="scss" scoped>
.error-dialog-content {
  width: 400px;
  padding: 10px;
}
</style>
