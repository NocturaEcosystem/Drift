<script setup lang="ts">

import { ref } from 'vue';

const isDragging = ref(false);
const startY = ref(0);
const currentY = ref(0);
const panel = ref<HTMLElement | null>(null)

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

  const halfPoint = vhToPx((-53.5 - 10) / 2);
  const collapsedY = vhToPx(-53.5);

  if (currentY.value >= halfPoint) {
    if (panel.value) {
      panel.value.style.transform = "translateY(10px)";
    }
    setTimeout(() => {
      currentY.value = 0;
      if (panel.value) panel.value.style.transform = "";
    }, 100);
  } else {
    const delta = collapsedY - currentY.value; // only animate the remaining push-up
    if (panel.value) {
      panel.value.style.transform = `translateY(${delta}px)`;
    }
    setTimeout(() => {
      currentY.value = collapsedY;
      if (panel.value) panel.value.style.transform = "";
    }, 100);
  }
}

let time = ref("")

function updateTime() {
  let date = new Date();
  const hour_24 = date.getHours();
  const month   = String(date.toLocaleString("en-US", { month: "short" }));
  const day     = String(date.getDate());

  const AM_PM   = hour_24 <= 12 ? "AM" : "PM"
  const hour    = String(hour_24 % 12 || 12);
  const minute = String(date.getMinutes());

  time.value = `${month} ${day} - ${hour}:${minute} ${AM_PM}`
}

window.setInterval(updateTime, 1000)

</script>

<template>
    <span class="time-set">{{ time }}</span>
    <div class="panel-wrap"
        :style="{ marginTop: `${currentY}px` }"
        @pointerdown="panelStart"
        @pointermove="panelMove"
        @pointerup="panelEnd"
        @pointercancel="panelEnd"
        ref="panel"
    >
      <div class="panel-card-container">
        <div class="panel-card">
            <div class="pill-box">
                <div class="long-pill">A</div>
                <div class="long-pill" style="width: 90%; margin-left: 20%;">G</div>

                <div class="long-pill">B</div>
                <div class="long-pill" style="width: 90%; margin-left: 20%;">H</div>
            </div>

            <div style="display: flex; flex-direction: row; ">
              <div class="background-cat" style="width: 60%; height: 150%; margin-left: 1%; display: flex; flex-direction: row; justify-content: space-evenly; align-items: center;">
                <div class="v-dial">Brightness</div>
                <div class="v-dial">Volume</div>
              </div>

              <div style="display: grid; grid-template-columns: repeat(2, 15vw); gap: 10px; margin-left: 10px; margin-top: 15%; row-gap: 25%;">
                <div class="button">E</div>
                <div class="button">S</div>
                <div class="button">C</div>
                <div class="button">O</div>
              </div>
            </div>
        </div>

        <div class="panel-card">
          <div style="display: flex; flex-direction: row; margin-top: 5%;">
            <div class="music background-cat" style="width: 50%; height: 100%;">
                <div class="card" style="width: 25vw; height: 25vw; align-self: center;">
                  I
                </div>
                <span style="margin-top: 15%;">
                  < || >
                </span>
            </div>
            <div style="display: flex; flex-direction: column; justify-content: center; gap: 10px; margin-left: 10px; margin-top: 10%;">
              <div class="button">Q</div>
              <div class="button">K</div>
            </div>
            <div class="long-pill" style="margin-left: 10px; height: 75%; align-self: center; margin-top: 10%;">F</div>
          </div>

          <div class="scroll-box">
            Message Box
          </div>
        </div>

        <div class="panel-card">
          <div class="scroll-box" style="height: 70%">
            M
          </div>

          <div style="display: flex;  height: 100%">
            <div style="display: flex; flex-direction: column; gap:10px">
              <div class="long-pill" style="width: 100%; height: 50%;">N</div>
              <div class="long-pill" style="width: 40vw; height: 40vw;">J</div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, 15vw); gap: 10px; margin-left: 10px; margin-top: 10%;">
              <div class="button">L</div>
              <div class="button">D</div>
              <div class="button">P</div>
              <div class="button">R</div>
            </div>
          </div>
        </div>

        <!--
          ====== LETTERS AND THEIR MEANING ======
            A: WIFI
            B: BLUETOOTH
            C: DND
            D: AIRPLANE MODE
            E: FLASHLIGHT
            F: LOW POWER MODE
            G: HOTSPOT
            H: CELLULAR
            I: MUSIC
            J: WEATHER
            K: TIMER
            L: SETTINGS
            M: DEVICES AND CHARGE
            N: SHARE
            O: SCREEN RECORDING
            P: SCAN QRCODE
            Q: RECORD(AUDIO/PHOTO) 
            R: POTRAIT LOCK
            S: CAMERA
        -->
      </div>
    </div>
</template>

<style src="../styles/topPanel.css"></style>
