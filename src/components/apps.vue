<script setup lang="ts">
import { GridItem, GridLayout } from 'grid-layout-plus';
import { Ref, ref, onMounted } from 'vue';

interface AppItem {
    x: number;
    y: number;
    w: number;
    h: number;
    name: string;
    icon: string;
    i: number;
    exec: string;
}
const apps: Ref<AppItem[]> = ref([])

onMounted(async () => {
    try {
        const response = await fetch(`${import.meta.env.BASE_URL}apps.json`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        apps.value = (await response.json()) as AppItem[];

        console.log("DEBUG:", apps.value)
    } catch (error) {
        console.error('Error loading apps:', error);
    }
});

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
const pageIndex = ref(1) // stores which page we are on, 1-index based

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
    if (currentX.value < 32) {
        // Move right by 1
        pageIndex.value += 1
        push.value = pageIndex.value * vwToPx(-47);
        console.log("Right", pageIndex.value, push.value)
    }
    else if (currentX.value > 32) {
        // Move left by 1
        if (pageIndex.value != 1) {
            pageIndex.value -= 1
        }
        push.value = pageIndex.value * vwToPx(-47);
        console.log("Left", pageIndex.value, push.value)
    }
}

function onLayoutUpdated(newLayout: AppItem[]) {
    console.log(newLayout)
}

</script>

<template>
    <GridLayout 
        class="test"
        v-model:layout="apps"
        :col-num="4"
        :row-height="9"
        :max-rows="4"
        :is-draggable="true"
        :is-resizable="false"
        :vertical-compact="false"
        :prevent-collision="true"
        :use-css-transforms="false"
        @layout-updated="onLayoutUpdated"

    >
        <GridItem 
            v-for="item in apps"
            :x="item.x"
            :y="item.y"
            :w="item.w"
            :h="item.h"
            :i="item.i"
            :key="item.i"
            :static="false"
        >
            <div class="app-wrap" :data-name="item.name" :data-exec="item.exec">
                <img :src="item.icon" class="app-ico" draggable="false" @click="console.log(item.name)">
            </div>
        </GridItem>

    </GridLayout>
</template>

<style src="../styles//apps.css"></style>
<style src="../styles/panel.css"></style>
