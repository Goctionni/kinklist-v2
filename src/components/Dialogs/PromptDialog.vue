<template>
  <Dialog
    :titleText="title"
    @close="close()"
  >
    <div class="prompt-dialog-content">
      <div class="prompt-body">
        <label for="PromptInput">{{ inputLabel }}</label>
        <input id="PromptInput" type="text" ref="inputRef" v-model="model" @keydown.enter="ok()">
      </div>
      <div class="actions">
        <button class="dialog-action" @click="close()">Cancel</button>
        <button class="dialog-action action-primary" @click="ok()">Ok</button>
      </div>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import Dialog from "./Dialog.vue";

const props = defineProps<{
  title: string;
  inputLabel: string;
  value: string;
}>();

const emit = defineEmits<{
  (e: 'close', value: string | false): void;
}>();

const model = ref('');
const inputRef = ref<HTMLInputElement | null>(null);

watch(() => props.value, (val) => {
  model.value = val;
}, { immediate: true });

function close() {
  emit('close', false);
}

function ok() {
  emit('close', model.value);
}

onMounted(() => {
  inputRef.value?.focus();
});
</script>

<style lang="scss" scoped>
.prompt-dialog-content {
  display: flex;
  flex-direction: column;
  padding: 0 10px 10px;
  width: 300px;
  gap: 5px;

}

.prompt-body {
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  padding: .25em 0;
}

input {
  font-family: Arial;
  font-size: 16px;
  padding: .25em .5em;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: .4em;
}

.dialog-action {
  padding: .35em .7em;
  background-color: #FFF;
  border: solid rgba(0, 0, 0, .2) 1px;
  font-size: 16px;

  &:hover {
    border: solid rgba(0, 0, 0, .4) 1px;
  }

  &.action-primary {
    background-color: #246;
    color: #FFF;
    font-weight: bold;

    &:hover {
      background-color: #369;
    }
  }
}
</style>


<style lang="scss" scoped>
.prompt-dialog-content {
  display: flex;
  flex-direction: column;
  padding: 0 10px 10px;
  width: 300px;
  gap: 5px;

}

.prompt-body {
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  padding: .25em 0;
}

input {
  font-family: Arial;
  font-size: 16px;
  padding: .25em .5em;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: .4em;
}

.dialog-action {
  padding: .35em .7em;
  background-color: #FFF;
  border: solid rgba(0, 0, 0, .2) 1px;
  font-size: 16px;

  &:hover {
    border: solid rgba(0, 0, 0, .4) 1px;
  }

  &.action-primary {
    background-color: #246;
    color: #FFF;
    font-weight: bold;

    &:hover {
      background-color: #369;
    }
  }
}
</style>
