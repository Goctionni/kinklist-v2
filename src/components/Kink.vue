<template>
  <div class="kink">
    <h3>{{ localKink.name }}</h3>
    <input v-model="localKink.name" @input="emitUpdatedKink" />

    <!-- Add more fields as needed, using v-model="localKink.FIELDNAME" + @input="emitUpdatedKink" every time -->
    <button @click="editKink">Edit</button>
    <button @click="remove">Remove</button>
  </div>
</template>

<script setup lang="ts">
import { InKink, InKinkCategory } from "@/types/kinks";
import { PropType, ref, watch } from "vue";

const props = defineProps<{
  kink: InKink;
  category: InKinkCategory;
}>();

const emit = defineEmits<{
  (e: 'update:kink', kink: InKink): void;
  (e: 'remove', kink: InKink): void;
}>();

// Work with a local mutable copy, and emit to parent on change
const localKink = ref<InKink>({ ...props.kink });

watch(() => props.kink, (newVal) => {
  localKink.value = { ...newVal };
}, { deep: true });

function emitUpdatedKink() {
  emit("update:kink", localKink.value);
}

function editKink() {
  // Here you'd show a dialog, but we just emit up for the demo
  emitUpdatedKink();
}

function remove() {
  emit("remove", localKink.value);
}
</script>

<style scoped lang="scss">
.kink {
  border: 1px solid #999;
  border-radius: 2px;
  margin-bottom: 0.5em;
  padding: 4px;
  background-color: #fff;
  display: flex;
  align-items: center;
  gap: 0.75em;
}

.kink h3 {
  font-size: 15px;
  margin: 0 0.5em 0 0;
  flex: 1 1 auto;
  font-family: Verdana, Arial, sans-serif;
}

.kink input[type="text"],
.kink input[type="number"],
.kink input[type="search"] {
  padding: 2px 6px;
  border: 1px solid #bbb;
  border-radius: 2px;
  font-size: 12px;
}

.kink button {
  background: #4980ae !important;
  color: #fff !important;
  border: none;
  border-radius: 3px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  padding: 4px 10px;
  margin-left: 0.25em;
}
.kink button:hover {
  opacity: 0.85;
}

.kink:not(:last-child) {
  border-bottom: 1px solid #999;
}

/* If you later add a visual rating indicator,
.rating-label,
.rating-label::before {
  transition: all 0.3s ease-in-out;
}
.rating-label:hover,
.rating-label:hover::before {
  opacity: 0.75;
}
*/
</style>