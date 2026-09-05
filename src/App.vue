<script setup lang="ts">
import topPanel from './components/topPanel.vue';
import dock from "./components/panel.vue";
import workspaceIndicator from './components/workspace.vue';
import over from './components/over.vue';
import apps from './components/apps.vue';
</script>
<style src="./styles/vars.css"></style>
<style src="./styles/main.css"></style>

<template>
  <apps></apps>
  <topPanel />
  <dock />
  
  <over />

  <!--<workspaceIndicator />-->
</template>

<style></style>
