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
                <!-- Client ID input removed! -->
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
// Your full composition API script here.
// No references to clientId, only use IMGUR_CLIENT_ID from constants.ts in upload logic.
</script>

<style>
html, body {
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  background: #f6f6f6;
  color: #222;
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

.icon-button {
  border: 0;
  background: transparent;
  position: relative;
}

.add-icon::before,
.add-icon::after {
  content: '';
  position: absolute;
  width: 10%;
  height: 60%;
  left: 45%;
  top: 20%;
  background-color: currentColor;
  border-radius: 100vh;
}
.add-icon::after {
  transform: rotate(90deg);
}

.edit-icon::before,
.edit-icon::after {
  --base-transform: translate(-50%, -50%) rotate(45deg);
  content: '';
  position: absolute;
  width: 10%;
  height: 10%;
  left: 50%;
  top: 50%;
  background-color: currentColor;
}
.edit-icon::before {
  transform: var(--base-transform) translateY(-260%);
}
.edit-icon::after {
  height: 57%;
  clip-path: polygon(0% 0%, 100% 0%, 100% 80%, 50% 100%, 0% 80%);
  transform: var(--base-transform) translateY(20%);
}

.remove-icon::before,
.remove-icon::after {
  content: '';
  position: absolute;
  width: 10%;
  height: 70%;
  left: 45%;
  top: 15%;
  background-color: currentColor;
}
.remove-icon::before {
  transform: rotate(45deg);
}
.remove-icon::after {
  transform: rotate(-45deg);
}

body.theme-dark {
  filter: invert(1) hue-rotate(180deg);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity .35s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  gap: 1em;  
  background: #E2E2E8;
}

header {
  background-color: #EEE;
  display: flex;
  padding: 10px;
  gap: 1em;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%), 0 1px 2px rgb(0 0 0 / 24%);
}

@media (min-width: 1200px) {
  header {
    --h-padding: calc(calc(100vw - min(100vw, 1700px)) / 2);
    padding-left: var(--h-padding);
    padding-right: var(--h-padding);
  }
}

@media (max-width: 1199px) {
  header {
    flex-direction: column;

    > button {
      height: 37px;
    }
    .dropdown-container {
      height: 37px;
    }
  }
}

.client-id {
  display: none; /* Optional: ensure hidden if accidentally left */
}

h1 {
  margin: 0;
}

main {
  padding-bottom: 2em;
  display: flex;
  gap: 1em;
  max-width: min(100vw, 1700px);
  width: 100%;
  margin: 0 auto;
}

.dropdown-toggle {
  background-color: #246;
  border: 0;
  border-radius: 4px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 37px;
  &::before {
    position: absolute;
    content: '';
    border: solid #FFF 3px;
    border-top-color: transparent;
    border-left-color: transparent;
    width: 40%;
    height: 40%;
    transform: translateY(-25%) rotate(45deg);
  }
}

.dropdown-container {
  position: relative;
}

.backdrop {
  position: fixed;
  background-color: #000;
  opacity: .2;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}
.options-dropdown-content {
  position: absolute;
  margin-top: 10px;
  right: 0;
  width: 200px;
  background-color: #FFF;
  box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
  padding: 10px;
  z-index: 2;
}

.option.checkbox {
  input {
    display: none;
  }

  label {
    position: relative;
    cursor: pointer;
    padding-left: calc(20px + .3em);
    height: 24px;
    font-size: 16px;
    line-height: 24px;
    display: block;

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 0;
      top: 2px;
      display: block;
    }

    &::before {
      width: 20px;
      height: 20px;
      border: solid #000 2px;
      transition: background-color .2s ease-in-out;
    }

    &::after {
      width: 0px;
      height: 0px;
      transition: height .2s ease-in, width .2s .2s ease-out;
      border: solid #FFF 2px;
      border-top-color: transparent;
      border-right-color: transparent;
      transform-origin: top left;
      transform: translateY(8px) translateX(3px) rotate(-40deg);
    }
  }

  input:checked + label {
    &::before {
      background-color: #000;
    }

    &::after {
      height: 8px;
      width: 13px;
    }
  }
}

.about-btn {
  border: 0;
  padding-left: calc(20px + 0.3em);
  font-size: 16px;
  line-height: 24px;
  cursor: pointer;
}

input {
  border: solid rgba(0, 0, 0, .25) 1px;
  border-radius: 5px;
  padding: 5px 10px;
  height: 35px;
}

.add-category-btn {
  position: fixed;
  bottom: 1em;
  right: 1em;
  background-color: #246;
  font-size: 1.5em;
  cursor: pointer;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  color: #FFF;

  &::before,
  &::after {
    transition: transform .3s ease-in-out;
  }

  &:hover {
    background-color: #369;

    &::before {
      transform: rotate(90deg);
    }

    &::after {
      transform: rotate(180deg);
    }
  }
}

.column {
  display: flex;
  flex-direction: column;
  gap: 1em;
  flex: 1;
}

.list-mode-container {
  display: flex;
  align-items: center;
  gap: 6px;

  label {
    font-size: 14px;
    color: inherit;
    white-space: nowrap;
  }

  select {
    background: #246;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 4px 8px;
    font-size: 14px;
    cursor: pointer;
  }
}
</style>
