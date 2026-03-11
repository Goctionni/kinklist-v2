<template>
  <Dialog
    :titleText="title"
    @close="close()"
  >
    <div class="edit-category-dialog-content">
      <div class="edit-category-body">
        <div class="category-name">
          <label for="NameInput">Category name:</label>
          <input id="NameInput" type="text" ref="inputRef" v-model="categoryName">
        </div>

        <div class="subcategories-head">
          <label>Subcategories</label>
          <button class="add-subcategory icon-button add-icon" @click="addSubcategory()">
            <span class="sr-only tooltip">Add subcategory</span>
          </button>
        </div>
        <ul class="subcategories">
          <li v-for="(subcategory, i) in subcategories" :key="`sucategory-${i}`" class="subcategory">
            <input v-model="subcategories[i]">
            <button class="remove-subcategory icon-button remove-icon" @click="removeSubcategory(i)">
              <span class="sr-only tooltip">Remove subcategory</span>
            </button>
          </li>
        </ul>
      </div>
      <div class="actions">
        <button class="dialog-action" @click="close()">Cancel</button>
        <button class="dialog-action action-primary" @click="ok()">Ok</button>
      </div>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { InKinkCategory } from "@/types/kinks";
import Dialog from "./Dialog.vue";

const props = defineProps<{
  category?: InKinkCategory;
}>();

const emit = defineEmits<{
  (e: 'close', value: false | Pick<InKinkCategory, 'name' | 'subcategories'>): void;
}>();

const categoryName = ref('');
const subcategories = ref<string[]>(['General']);
const inputRef = ref<HTMLInputElement | null>(null);

const title = computed(() => props.category ? 'Edit category' : 'New category');

watch(() => props.category, (cat) => {
  if (!cat) {
    categoryName.value = '';
    subcategories.value = ['General'];
  } else {
    categoryName.value = cat.name;
    subcategories.value = cat.subcategories.slice();
  }
}, { immediate: true });

function addSubcategory() {
  subcategories.value.push('');
}

function removeSubcategory(index: number) {
  subcategories.value.splice(index, 1);
}

function close() {
  emit('close', false);
}

function ok() {
  emit('close', {
    name: categoryName.value,
    subcategories: subcategories.value,
  });
}

onMounted(() => {
  inputRef.value?.focus();
});
</script>

<style lang="scss" scoped>
.edit-category-dialog-content {
  display: flex;
  flex-direction: column;
  padding: 0 10px 10px;
  width: 300px;
  gap: 5px;

}

.edit-category-body,
.category-name {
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

.subcategories-head {
  display: flex;
  margin-top: 1em;
  gap: .4em;

  label {
    flex: 1;
  }

  button {
    width: 25px;
    height: 25px;
  }
}

.subcategories {
  display: flex;
  flex-direction: column;
  gap: .4em;
  padding: 0;
  margin: 0 0 .5em;
}

.subcategory {
  display: flex;
  gap: .4em;
  padding: 0;
  margin: 0;

  input {
    flex: 1;
  }

  button {
    width: 30px;
    height: 30px;
  }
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
