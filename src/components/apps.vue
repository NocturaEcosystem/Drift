<script setup lang="ts">
import { GridItem, GridLayout } from 'grid-layout-plus';
import { computed, Ref, ref, onMounted } from 'vue';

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
    } catch (error) {
        console.error('Error loading apps:', error);
    }
});


function onLayoutUpdated(newLayout: AppItem[]) {
    console.log(newLayout)
}

const pages = ref(4)
const colsPerPage = 4
const viewportWidth = ref(window.innerWidth)
const cols = computed(() => pages.value * colsPerPage)
const canvasWidth = computed(() => viewportWidth.value * pages.value)
const appsGrid = ref<HTMLElement | null>()
function handlePageSwitch() {
    if (appsGrid.value && appsGrid.value.scrollLeft > viewportWidth.value) {
        appsGrid.value.scrollLeft = viewportWidth.value;
    }
}
</script>

<template>
    <div ref="appsGrid" @scroll="handlePageSwitch" :style="{ overflow: 'auto', scrollbarWidth: 'none'}">
        <GridLayout 
            class="test"
            :style="{ width: `${canvasWidth}px`}"
            v-model:layout="apps"
            :col-num="cols"
            :row-height="9"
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
    </div>
</template>

<style src="../styles//apps.css"></style>
<style src="../styles/panel.css"></style>
