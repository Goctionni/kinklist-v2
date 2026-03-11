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

<script lang="ts">
import { InKink, InKinkCategory } from "@/types/kinks";
import { Rating } from "@/types/ratings";
import { Vue, Component, Prop, Watch } from "vue-property-decorator";
import { showDialog } from "./Dialogs/dialog";
import CommentDialog from "./Dialogs/CommentDialog.vue";
import PromptDialog from "./Dialogs/PromptDialog.vue";

@Component
export default class KinkComponent extends Vue {
  @Prop() kink!: InKink;
  @Prop() category!: InKinkCategory;
  @Prop() ratings!: Rating[];

  localKink: InKink = {} as InKink;

  created() {
    this.copyKink(this.kink);
  }

  @Watch("kink", { deep: true })
  onKinkChanged(newVal: InKink) {
    this.copyKink(newVal);
  }

  copyKink(source: InKink) {
    // Deep clone for editing (if needed use lodash/cloneDeep)
    this.localKink = JSON.parse(JSON.stringify(source));
  }

  emitUpdatedKink() {
    this.$emit("update:kink", this.localKink);
  }

  setRating(subcategory: string, value: string) {
    this.$set(this.localKink.ratings, subcategory, value);
    this.emitUpdatedKink();
  }

  async editKink() {
    const result: false | string = await showDialog(PromptDialog, {
      title: "Edit kink",
      inputLabel: "Kink name:",
      value: this.localKink.name,
    });
    if (result !== false) {
      if (!result) this.remove();
      else {
        this.localKink.name = result;
        this.emitUpdatedKink();
      }
    }
  }

  remove() {
    this.$emit("remove", this.localKink);
  }

  async addComment() {
    await showDialog(CommentDialog, { category: this.category, kink: this.localKink });
    if (!this.localKink.comment?.trim()) {
      this.localKink.comment = undefined;
    }
    this.emitUpdatedKink();
  }
}
</script>

<style scoped lang="scss">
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

header {
  display: flex;
  grid-area: name;
  align-items: center;
  gap: .2em;
}

header h3 {
  flex: 1;
  font-size: 17px;
}

.kink-ratings {
  display: flex;
  gap: 1.5em;
  grid-area: ratings;
}

input[type="radio"] {
  display: none;
}

.kink-rating {
  display: flex;
  flex-direction: column;
  padding-left: 0.4em;
  border-radius: 6px;
  gap: .2em;
}

.rating-wrapper {
  display: flex;
  gap: 4px;
}

.rating-wrapper label {
  position: relative;
  display: block;
  width: 18px;
  height: 18px;
  cursor: pointer;

  &::before,
  &::after {
    content: "";
    position: absolute;
    display: block;
    inset: 0;
    border-radius: 50%;
    transition: all 0.3s ease-in-out;
  }

  &::before {
    background-color: var(--color);
    opacity: 0.35;
  }

  &::after {
    border: 1px solid #444;
  }

  &:hover {
    transform: scale(1.15);
    &::before {
      opacity: 0.75;
    }
    &::after {
      border: 2px solid #000;
    }
  }
}

.radio-container label.active {
  &::before {
    opacity: 1;
  }

  &::after {
    border: 2px solid #000;
  }

  box-shadow: 0 0 0 2px #000;
  border-radius: 50%;
}

.kink-item .kink-actions .icon-button {
  opacity: 0;
}
.kink-item:hover .kink-actions .icon-button {
  opacity: 1;
}

.kink-actions {
  grid-area: actions;
  display: flex;
  gap: .1em;

  .icon-button {
    width: 20px;
    height: 20px;
  }

  .edit-icon {
    color: #FFF;
    background-color: #36C;
    border-radius: 25%;
  }
  .remove-icon {
    color: #FFF;
    background-color: #F66;
    border-radius: 25%;
  }
}

.kink-item:hover .comment-action button .icon-comment {
  opacity: 0.5;
}
.kink-item .comment-action button .icon-comment {
  &:hover,
  &.has-comment {
    opacity: 1;
  }
}

.comment-action {
  grid-area: comment;
  display: flex;
  align-items: center;
  justify-content: center;

  button {
    width: 35px;
    height: 35px;
    padding: 0;
    border-radius: 50%;

    .icon-comment {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 35px;
      height: 35px;
      opacity: 0;

      &::before {
        content: '';
        position: absolute;
        background-color: #FFF;
        width: 29px;
        height: 19px;
        border-radius: 100%;
        left: 3px;
        top: 6px;
        border: solid #000 1px;
      }

      &::after {
        content: '';
        position: absolute;
        background-color: #FFF;
        width: 7px;
        height: 10px;
        top: 16px;
        left: 6px;
        transform: skewY(-45deg);
        border-left: solid #000 1.5px;
<template>
  <transition name="fade" mode="out-in">
    <Importing v-if="importing" />
    <div v-else class="app">
      <header>
        <h1>Kinklist</h1>
        <input type="text" v-model="username" placeholder="Enter username" />
        <div class="spacer"></div>
        <Legend :ratings="ratings" @updateRatings="updateRatings($event)" />
        <ExportButton :loading="uploading" @click="exportImage()" />
        <DownloadButton @click="onDownloadImage()" />
        <div class="list-mode-container">
          <label for="listMode">List Mode:</label>
          <select id="listMode" v-model="listMode">
            <option value="standard">Standard</option>
            <option value="detailed">Detailed</option>
          </select>
        </div>
        <div class="dropdown-container">
          <button class="dropdown-toggle hide-text" @click="toggleOptions(true)">Options</button>
          <transition name="fade">
            <div class="options-dropdown" v-if="showOptions">
              <div class="backdrop" @click="toggleOptions(false)"></div>
              <div class="options-dropdown-content">
                <div class="option checkbox">
                  <input type="checkbox" id="darkmode" v-model="darkMode">
                  <label for="darkmode">Dark mode</label>
                </div>
                <div class="option checkbox">
                  <input type="checkbox" id="encodeData" v-model="encodeData">
                  <label for="encodeData">Encode data</label>
                </div>
                <button class="about-btn" @click="showAbout()">About</button>
                <div class="client-id">
                  <label for="clientid">IMGUR Client ID</label>
                  <input type="text" name="clientid" v-model="clientId" />
                </div>
              </div>
            </div>
          </transition>
        </div>
      </header>
      <main class="body">
        <div class="column" v-for="(col, i) in columns" :key="`col-${i}`">
          <Category
            v-for="category in col"
            :key="category.name"
            :category="category"
            :ratings="ratings"
            @removeCategory="removeCategory(category)"
            @addKink="addKink(category)"
            @removeKink="removeKink(category, $event)"
          />
        </div>
      </main>
      <button class="icon-button add-category-btn add-icon" @click="addCategory()">
        <span class="sr-only tooltip tooltip-left">Add category</span>
      </button>
    </div>
  </transition>
</template>

<script setup lang="ts">
// ... [keep the FULL script from 'main' (no changes needed)]
// No conflict here, so leave as in main branch!
</script>

<style>
/* --- Global Polish (already from your changes) --- */
html, body {
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

button, select {
  font-family: inherit;
  font-size: inherit;
}

.primary-button,
button.primary,
select {
  background: #4980ae !important;
  color: #fff !important;
  border: none;
  transition: all 0.3s ease-in-out;
}

.primary-button:hover,
button.primary:hover,
select:hover {
  opacity: 0.85;
}

.dropdown-toggle,
.add-category {
  background: #4980ae !important;
  color: #fff !important;
  transition: all 0.3s ease-in-out;
}

.dropdown-toggle:hover,
.add-category:hover {
  opacity: 0.85;
}

/* --- App-specific UI and icon polish from main --- */
.icon-button {
  border: 0;
  background: transparent;
  position: relative;
}

/* ... keep the rest of your .icon-button, .add-icon, .edit-icon, body.theme-dark, .fade, etc styles from main ... */
</style>

<style lang="scss" scoped>
/* ...keep the full .app, header, @media, .dropdown, .about-btn, input, 
     .add-category-btn, .column, .list-mode-container, etc. as in main branch... */
</style>