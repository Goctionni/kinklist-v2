<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App"
}
</script>

<style>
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
</style>