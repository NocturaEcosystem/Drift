<script setup lang="ts">
import { ref, computed } from 'vue';
function vhToPx(vh: number): number {
  return (vh * window.innerHeight) / 100;
}

function vwToPx(vw: number): number {
  return (vw * window.innerWidth) / 100;
}

function pxToVh(px: number): number {
  if (window.innerHeight === 0) return 0;
  return (px / window.innerHeight) * 100;
}

const push = ref(0)
const isDragging = ref(false)
const startX = ref(0)
const currentX = ref(0)
const lastPush = ref(0)

function pagesStart(e: PointerEvent) {
    isDragging.value = true
    startX.value = e.clientX; 

    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    lastPush.value = push.value
}

function pagesMove(e: PointerEvent) {
    if (isDragging.value) {
        currentX.value = e.clientX - startX.value
        if (currentX.value > vwToPx(-70) && currentX.value < vwToPx(70)) {
            push.value = lastPush.value + currentX.value
        }
        
        console.log("DEBUG:", currentX.value, vwToPx(-90))
    }
}

function pagesEnd(e: PointerEvent) {
    if (!isDragging.value) return;
    isDragging.value = false;
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) {
        el.releasePointerCapture(e.pointerId);
    }
    if (currentX.value < 32 && currentX.value > -32) {
        push.value = lastPush.value - vwToPx(75)
    }
}

</script>

<template>
    <div class="apps-container"
        @pointerdown="pagesStart"
        @pointermove="pagesMove"
        @pointerup="pagesEnd"
        @pointercancel="pagesEnd"
    >
        <div class="apps-page" :style='{ "margin-left": `${push}px` }'>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
        </div>
                <div class="apps-page">
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
            <div class="app-wrap">
                <img src="/tauri.svg" class="app-ico" />
            </div>
        </div>
    </div>
</template>

<style src="../styles//apps.css"></style>