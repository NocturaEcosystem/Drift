<script setup lang="ts">

import { ref } from 'vue';

const isDragging = ref(false);
const startY = ref(0);
const currentY = ref(0);

function vhToPx(vh: number): number {
  return (vh * window.innerHeight) / 100;
}

function pxToVh(px: number): number {
  if (window.innerHeight === 0) return 0;
  return (px / window.innerHeight) * 100;
}

function panelStart(e: PointerEvent) {
  isDragging.value = true;
  startY.value = e.clientY - currentY.value;
  
  const el = e.currentTarget as HTMLElement;
  el.setPointerCapture(e.pointerId);
};

function panelMove(e: PointerEvent) {
  if (isDragging.value) {
    const temp = e.clientY - startY.value;
    if (temp > vhToPx(-53.5) && temp < vhToPx(0)) {
        currentY.value = temp
    }
  }
};

function panelEnd(e: PointerEvent) {
  if (!isDragging.value) return;
  isDragging.value = false;
  
  const el = e.currentTarget as HTMLElement;
  if (el.hasPointerCapture(e.pointerId)) {
    el.releasePointerCapture(e.pointerId);
  }
  let halfPoint = vhToPx((-53.5 - 10) / 2) // slightly offset
  if (currentY.value == halfPoint) {
    currentY.value = 0
  } else if(currentY.value > halfPoint) {
    currentY.value = 0
  } else {
    currentY.value = vhToPx(-53.5)
  }

};


</script>

<template>
    <span class="time-set">Jul 14 4:23 PM</span>
    <div class="panel-wrap"
        :style="{ transform: `translateY(${currentY}px)` }"
        @pointerdown="panelStart"
        @pointermove="panelMove"
        @pointerup="panelEnd"
        @pointercancel="panelEnd"
    >
      <div class="panel-card-container">
        <div class="panel-card">
          <!-- Volume & Brightness-->
        </div>
        <div class="panel-card">
          <!-- Control buttons -->
        </div>
        <div class="panel-card">
          <!-- Messages -->
        </div>
        <div class="panel-card">
          <!-- Music playing -->
        </div>
      </div>
    </div>
</template>

<style src="../styles/topPanel.css"></style>
