<script setup lang="ts">
import topPanel from './components/topPanel.vue';
import dock from "./components/panel.vue";
import workspaceIndicator from './components/workspace.vue';
import over from './components/over.vue';
import apps from './components/apps.vue';

document.addEventListener("contextmenu", (e) => {
  e.preventDefault()
})


</script>
<style src="./styles/vars.css"></style>
<style src="./styles/main.css"></style>

<template>
  <apps />
  <topPanel />
  <dock />
  

  <!--<workspaceIndicator />-->
</template>

<style></style>
