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

<script lang="ts">
import { InKink, InKinkCategory } from '@/types/kinks'
import { Rating } from '@/types/ratings';
import { Vue, Component, Prop, Watch } from 'vue-property-decorator'
import { showDialog } from './Dialogs/dialog';
import EditCategoryDialog from './Dialogs/EditCategoryDialog.vue';
import Kink from './Kink.vue';

@Component({
  components: {
    Kink,
  },
})
export default class Category extends Vue {
    @Prop() category!: InKinkCategory;
    @Prop() ratings!: Rating[];

    // Local copy of category prop for safe mutation
    localCategory: InKinkCategory = {} as InKinkCategory;

    created() {
      this.copyCategory(this.category);
    }

    @Watch('category', { deep: true })
    onCategoryChanged(newVal: InKinkCategory) {
      this.copyCategory(newVal);
    }

    copyCategory(source: InKinkCategory) {
      // Shallow clone (works for your current use, not for very deep tree)
      this.localCategory = {
        ...source,
        kinks: [...source.kinks],
        subcategories: [...source.subcategories],
      };
    }

    async editCategory(): Promise<void> {
      type CategoryModalResult = false | Pick<InKinkCategory, "name" | "subcategories">;
      const result: CategoryModalResult = await showDialog(EditCategoryDialog, {
        category: this.localCategory,
      });
      if (!result) return;

      this.localCategory.name = result.name;
      type Ratings = Record<string, string>;
      this.localCategory.subcategories = result.subcategories;
      this.localCategory.kinks = this.localCategory.kinks.map((kink): InKink => {
        return {
          ...kink,
          ratings: result.subcategories.reduce((ratings, subcategory): Ratings => {
            return {
              ...ratings,
              [subcategory]: kink.ratings[subcategory] || this.ratings[0].name
            };
          }, {}),
        }
      });
      // Notify parent about the change
      this.$emit('update:category', this.localCategory);
    }

    removeCategory(): void {
      this.$emit('removeCategory');
    }

    addKink(): void {
      this.$emit('addKink');
    }

    removeKink(kink: InKink): void {
      this.$emit('removeKink', kink);
    }

    // Handle updates from Kink child components
    updateKink(updatedKink: InKink): void {
      const idx = this.localCategory.kinks.findIndex(k => k.id === updatedKink.id);
      if (idx !== -1) {
        this.localCategory.kinks.splice(idx, 1, { ...updatedKink });
        this.$emit('update:category', this.localCategory); // keep parent synced, if needed
      }
    }
}
</script>

<style scoped lang="scss">
.kink-category {
  background-color: #FFF;
  border-radius: 3px;
  padding: 0 0 .25em;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 24%);
  border: solid #999 1px;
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

button {
  width: 30px;
  aspect-ratio: 1;
  border: 0;
  cursor: pointer;
  color: #FFF;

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

.add-kink {
  outline: solid rgba(255, 255, 255, 0.5) 1px;
  outline-offset: -1px;
  color: #FFF;
}

.edit-category {
  outline: solid rgba(255, 255, 255, 0.4) 1px;
  outline-offset: -1px;
  color: #FFF;
}

.remove-category {
  outline: solid rgba(255, 255, 255, 0.4) 1px;
  outline-offset: -1px;
  color: #FFF;
}
</style>