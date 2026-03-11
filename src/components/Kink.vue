<template>
  <section class="kink-item">
    <header class="kink-head">
      <h3>{{ localKink.name }}</h3>
    </header>
    <div class="kink-ratings">
      <div class="kink-rating" v-for="subcategory in category.subcategories" :key="subcategory">
        <div class="subcategory-text" v-if="category.subcategories.length > 1">{{ subcategory }}</div>
        <div class="rating-wrapper">
          <div
            v-for="rating in ratings"
            :key="`kink:${localKink.name}-sub:${subcategory}-${rating.name}`"
            :style="{ '--color': rating.color }"
            class="radio-container"
          >
            <label
              :class="{ active: localKink.ratings[subcategory] === rating.name }"
              @click="setRating(subcategory, rating.name)"
            >
              <input
                :checked="localKink.ratings[subcategory] === rating.name"
                :value="rating.name"
                :name="`${category.name}-kink:${localKink.name}-sub:${subcategory}`"
                type="radio"
                readonly
              />
            </label>
          </div>
        </div>
      </div>
    </div>
    <div class="kink-actions">
      <button @click="editKink" class="icon-button edit-icon">
        <span class="sr-only tooltip">Edit Kink</span>
        <span class="icon-edit"></span>
      </button>
      <button @click="remove" class="icon-button remove-icon">
        <span class="sr-only tooltip">Remove Kink</span>
        <span class="icon-remove"></span>
      </button>
    </div>
    <div class="comment-action">
      <button @click="addComment" class="icon-button">
        <span class="sr-only tooltip">
          <template v-if="!localKink.comment">Add Comment</template>
          <template v-else>View/Edit/Remove Comment</template>
        </span>
        <span :class="{ 'icon-comment': true, 'has-comment': localKink.comment}">
          <span></span>
        </span>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { InKink, InKinkCategory } from "@/types/kinks";
import { Rating } from "@/types/ratings";
import { showDialog } from "./Dialogs/dialog";
import CommentDialog from "./Dialogs/CommentDialog.vue";
import PromptDialog from "./Dialogs/PromptDialog.vue";

const props = defineProps<{
  kink: InKink;
  category: InKinkCategory;
  ratings: Rating[];
}>();

const emit = defineEmits<{
  (event: 'update:kink', val: InKink): void;
  (event: 'remove', val: InKink): void;
}>();

const localKink = ref<InKink>(JSON.parse(JSON.stringify(props.kink)));

watch(() => props.kink, (newVal) => {
  localKink.value = JSON.parse(JSON.stringify(newVal));
}, { deep: true });

function emitUpdatedKink() {
  emit("update:kink", JSON.parse(JSON.stringify(localKink.value)));
}

function setRating(subcategory: string, value: string) {
  localKink.value.ratings[subcategory] = value;
  emitUpdatedKink();
}

async function editKink() {
  const result: false | string = await showDialog(PromptDialog, {
    title: "Edit kink",
    inputLabel: "Kink name:",
    value: localKink.value.name,
  });
  if (result !== false) {
    if (!result) remove();
    else {
      localKink.value.name = result;
      emitUpdatedKink();
    }
  }
}

function remove() {
  emit("remove", localKink.value);
}

async function addComment() {
  await showDialog(CommentDialog, { category: props.category, kink: localKink.value });
  if (!localKink.value.comment?.trim()) {
    localKink.value.comment = undefined;
  }
  emitUpdatedKink();
}
</script>

<style scoped lang="scss">
/* (your style block remains unchanged) */
.kink-item {
  display: grid; 
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  gap: 5px 5px; 
  grid-template-areas: 
    "name actions"
    "ratings comment"; 
  padding: .25em 0;
  position: relative;
  isolation: isolate;

  &:hover::before {
    content: '';
    position: absolute;
    z-index: -1;
    background-color: rgba(0, 0, 0, .1);
    inset: -.1em -.75em -.3em;
    border-top: solid rgba(0, 0, 0, .1) 1px;
    border-bottom: solid rgba(0, 0, 0, .1) 1px;
    pointer-events: none;
  }
}

/* ...the rest of your style is unchanged... */
</style>
