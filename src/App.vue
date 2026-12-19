<script setup lang="ts">
import topPanel from './components/topPanel.vue';
import dock from "./components/panel.vue";
import workspaceIndicator from './components/workspace.vue';
import apps from './components/apps.vue';
import { onBeforeUnmount, ref, Ref } from 'vue'
import customize from './components/customize.vue';
import knob from './components/knob.vue';

const knob_ref = ref<InstanceType<typeof knob>| null>(null)
const ground = ref<HTMLElement | null>()
const dockShow = ref<boolean>(true)
const customizeShow = ref<boolean>(false)
const outted = ref<boolean>(false)

let holdTimer: ReturnType<typeof setTimeout> | null = null
function startHold() {
  cancelHold()
  if (outted && ground.value) {
      outted.value = false
      ground.value.style.scale = "1.0"
      ground.value.style.borderRadius = "0px"
      ground.value.style.outline = "none"
      dockShow.value = true
      customizeShow.value = false
  }
  holdTimer = setTimeout(() => {
    out()
  }, 1500)
}

function cancelHold() {
  if (holdTimer !== null) {
    clearTimeout(holdTimer)
    holdTimer = null
  }
}

function out() {
  cancelHold()
  if (ground.value) {
    outted.value = true
    ground.value.style.scale = "0.8"
    ground.value.style.borderRadius = "12px"
    ground.value.style.outline = "3px solid var(--primaryColor)"
    dockShow.value = false
    customizeShow.value = true
  }
}



document.addEventListener("contextmenu", (e) => {
  e.preventDefault()
})



onBeforeUnmount(cancelHold)

</script>
<style src="./styles/vars.css"></style>
<style src="./styles/main.css"></style>

<template>
  <div class="ground" ref="ground"
      @pointerdown="startHold"
      @pointerup="cancelHold"
      @pointerleave="cancelHold"
      @pointercancel="cancelHold"
  >
    <apps />
    <workspaceIndicator style="display: none;"/>
  </div>

  <div class="AT"> <!-- AT = Always on top/above-->
    <topPanel />
    <dock v-show="dockShow"/>
    <customize v-show="customizeShow"/>
    <knob ref="knob_ref"/>
  </div>


</template>

<style src="../src/styles/app.css"></style>
