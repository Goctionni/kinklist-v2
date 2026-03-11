<template>
  <Dialog
    titleText="About"
    @close="emit('close')"
  >
    <div class="about-dialog-content">
      <p>
        Kinklist was created by Goctionni to help people easily and quickly communicate their
        preferences. It is open source under the MIT license. You are thus free modify source
        code in any way you wish. Credit is appreciated but not required.
      </p>
      <p>
        If you have questions about kinklist, or suggestions, you can leave me a message on
        Reddit (/u/Goctionni) or an issue on Github. I always enjoy hearing of people using
        things I made, so if you're using Kinklist for your community- hearing about that is
        also just lovely.
      </p>
      <ul>
        <li><a href="https://github.com/Goctionni/kinklist-v2" target="_blank">Github</a></li>
        <li><a href="https://www.reddit.com/user/Goctionni/" target="_blank">reddit.com/u/Goctionni</a></li>
        <li>Discord: Goctionni</li>
      </ul>
    </div>
  </Dialog>
</template>

<script setup lang="ts">
import Dialog from "./Dialog.vue";

const emit = defineEmits<{
  (e: 'close'): void;
}>();
</script>

<style lang="scss" scoped>
.about-dialog-content {
  width: 400px;
  width: max(400px, min(80vw, 650px));
  padding: 10px;

  p:first-child {
    margin-top: 0;
  }
}
</style>
