<template>
  <section class="kink-category">
    <header>
      <h2>{{ localCategory.name }}</h2>
      <button class="add-icon add-kink icon-button" @click="addKink()">
        <span class="sr-only tooltip">Add Kink</span>
      </button>
      <button class="edit-icon edit-category icon-button" @click="editCategory()">
        <span class="sr-only tooltip">Edit category</span>
      </button>
      <button class="remove-icon remove-category icon-button" @click="removeCategory()">
        <span class="sr-only tooltip">Remove category</span>
      </button>
    </header>
    <div class="category-kinks">
      <Kink
        v-for="kink in localCategory.kinks"
        :key="`${localCategory.id}-${kink.id}`"
        :kink="kink"
        :category="localCategory"
        :ratings="ratings"
        @remove="removeKink(kink)"
        @update:kink="updateKink"
        class="kink-item"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { InKink, InKinkCategory } from '@/types/kinks'
import { Rating } from '@/types/ratings';
import { ref, watch } from 'vue';
import { showDialog } from './Dialogs/dialog';
import EditCategoryDialog from './Dialogs/EditCategoryDialog.vue';
import Kink from './Kink.vue';

const props = defineProps<{
  category: InKinkCategory,
  ratings: Rating[]
}>();

const emit = defineEmits<{
  (e: 'update:category', updated: InKinkCategory): void;
  (e: 'removeCategory'): void;
  (e: 'addKink'): void;
  (e: 'removeKink', kink: InKink): void;
}>();

// Deep clone for local mutation (avoid props mutation)
const localCategory = ref<InKinkCategory>(JSON.parse(JSON.stringify(props.category)));

watch(() => props.category, (newVal) => {
  localCategory.value = JSON.parse(JSON.stringify(newVal));
}, { deep: true });

async function editCategory() {
  type CategoryModalResult = false | Pick<InKinkCategory, "name" | "subcategories">;
  const result: CategoryModalResult = await showDialog(EditCategoryDialog, {
    category: localCategory.value,
  });
  if (!result) return;

  localCategory.value.name = result.name;
  localCategory.value.subcategories = result.subcategories;
  localCategory.value.kinks = localCategory.value.kinks.map((kink): InKink => {
    return {
      ...kink,
      ratings: result.subcategories.reduce((ratings, subcategory) => {
        return {
          ...ratings,
          [subcategory]: kink.ratings[subcategory] || props.ratings[0].name
        };
      }, {} as Record<string, string>),
    }
  });

  emit('update:category', localCategory.value);
}

function removeCategory() {
  emit('removeCategory');
}

function addKink() {
  emit('addKink');
}

function removeKink(kink: InKink) {
  emit('removeKink', kink);
}

// Handle updates from Kink child components
function updateKink(updatedKink: InKink) {
  const idx = localCategory.value.kinks.findIndex(k => k.id === updatedKink.id);
  if (idx !== -1) {
    localCategory.value.kinks.splice(idx, 1, { ...updatedKink });
    emit('update:category', localCategory.value);
  }
}
</script>

<style scoped lang="scss">
.kink-category {
  background-color: #FFF;
  border: solid #999 1px;
  border-radius: 3px;
  padding: 0 0 .25em;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 24%);
}

header {
  display: flex;
  align-items: center;
  gap: .2em;
  background-color: #666;
  color: #FFF;
  padding: 4px 8px;
  border-bottom: solid #999 1px;
  border-radius: 2px 2px 0 0;
}

h2 {
  flex: 1;
  font-size: 18px;
  margin: 0;
  padding: 0;
}

// Card action icon buttons
button {
  width: 30px;
  aspect-ratio: 1;
  border: 0;
  cursor: pointer;
  color: #FFF !important;
  background: none;
  transition: background 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
}

.category-kinks {
  display: flex;
  flex-direction: column;
  gap: .25em;
  padding: .25em .25em 0;
}

.add-kink,
.edit-category,
.remove-category {
  outline: solid rgba(255,255,255,0.4) 1px;
  outline-offset: -1px;
  color: #FFF !important;
}
</style>