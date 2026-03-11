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
    // Shallow copy for editing (use lodash/cloneDeep for true deep copy if needed)
    this.localKink = { ...source };
  }

  emitUpdatedKink() {
    // Whenever localKink changes, notify parent
    this.$emit('update:kink', this.localKink);
  }

  editKink() {
    // For a dialog etc, update localKink and emit after
    this.emitUpdatedKink();
  }

  remove() {
    this.$emit('remove', this.localKink);
  }
}
</script>

<style scoped>
.kink {
  /* Add your styles here */
  border: 1px solid #ccc;
  margin-bottom: 0.5em;
  padding: 0.5em;
}
</style>