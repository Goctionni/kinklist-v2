<template>
  <section class="kink-category">
    <header>
      <h2>{{ category.name }}</h2>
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
        v-for="kink in category.kinks"
        :key="`${category.id}-${kink.id}`"
        :kink="kink"
        :category="category"
        :ratings="ratings"
        @remove="removeKink(kink)"
        class="kink-item"
      />
    </div>
  </section>
</template>

<script lang="ts">
import { InKink, InKinkCategory } from '@/types/kinks'
import { Rating } from '@/types/ratings';
import { Vue, Component, Prop } from 'vue-property-decorator'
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

    async editCategory(): Promise<void> {
      type CategoryModalResult = false | Pick<InKinkCategory, "name" | "subcategories">;
      const result: CategoryModalResult = await showDialog(EditCategoryDialog, {
        category: this.category,
      });
      if (!result) return;

      this.category.name = result.name;
      type Ratings = Record<string, string>;
      this.category.subcategories = result.subcategories;
      this.category.kinks = this.category.kinks.map((kink): InKink => {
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
