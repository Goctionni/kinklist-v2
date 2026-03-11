<template>
  <Dialog
    :titleText="`Comment for ${category.name}: ${kink.name}`"
    @close="emit('close')"
  >
    <div class="comment-dialog-content">
      <textarea ref="textareaRef" v-model="kink.comment" />
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { InKink, InKinkCategory } from "@/types/kinks";
import Dialog from "./Dialog.vue";

defineProps<{
  category: InKinkCategory;
  kink: InKink;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const textareaRef = ref<HTMLTextAreaElement | null>(null);

onMounted(() => {
  textareaRef.value?.focus();
});
</script>

<style lang="scss" scoped>
.comment-dialog-content {
  padding: 10px;

  textarea {
    width: max(100%, 400px);
    height: 100px;
    font-family: Arial;
    font-size: 16px;
  }
}
</style>


<style lang="scss" scoped>
.comment-dialog-content {
  padding: 10px;

  textarea {
    width: max(100%, 400px);
    height: 100px;
    font-family: Arial;
    font-size: 16px;
  }
}
</style>
