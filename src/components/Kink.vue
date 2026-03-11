<template>
  <div class="kink">
    <h3>{{ localKink.name }}</h3>
    <input v-model="localKink.name" @input="emitUpdatedKink" />

    <!-- Add more fields as needed, using v-model="localKink.FIELDNAME" + @input="emitUpdatedKink" every time -->
    <button @click="editKink">Edit</button>
    <button @click="remove">Remove</button>
  </div>
</template>

<script lang="ts">
import { InKink, InKinkCategory } from '@/types/kinks'
import { Vue, Component, Prop, Watch } from 'vue-property-decorator'

@Component
export default class KinkComponent extends Vue {
  @Prop() kink!: InKink;
  @Prop() category!: InKinkCategory;

  localKink: InKink = {} as InKink;

  created() {
    this.copyKink(this.kink);
  }

  @Watch('kink', { deep: true })
  onKinkChanged(newVal: InKink) {
    this.copyKink(newVal);
  }

  copyKink(source: InKink) {
    this.localKink = { ...source };
  }

  emitUpdatedKink() {
    this.$emit('update:kink', this.localKink);
  }

  editKink() {
    this.emitUpdatedKink();
  }

  remove() {
    this.$emit('remove', this.localKink);
  }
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

/* If you have a row for each kink (e.g., if this <div class="kink"> is in a list), 
   add this rule for table-style borders: */
.kink:not(:last-child) {
  border-bottom: 1px solid #999;
}

/* Rating indicator polish (edit selector as needed) */
.rating-label,
.rating-label::before {
  transition: all 0.3s ease-in-out;
}
.rating-label:hover,
.rating-label:hover::before {
  opacity: 0.75;
}
</style>