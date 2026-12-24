<script setup lang="ts">
import topPanel from './components/topPanel.vue';
import knob from './components/knob.vue';

</script>

<template>
  <div class="AT">
    <topPanel />
    <knob ref="knob_ref"/>
  </div>


</template>

<style src="../src/styles/app.css"></style>
<style src="./styles/vars.css"></style>
<style src="./styles/main.css"></style>
