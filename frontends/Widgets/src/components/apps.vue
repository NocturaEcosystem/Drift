<script setup lang="ts">
import { GridItem, GridLayout } from 'grid-layout-plus';
import { computed, Ref, ref, onMounted } from 'vue';
import { BaseDirectory, exists, readTextFile } from '@tauri-apps/plugin-fs';
import AppGrids from './appGrids.vue';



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

interface RawAppItem {
    w: number,
    h: number,
    name: string,
    icon: string,
    exec: string
}

function div(dividend: number, divisor: number): number {
    if (divisor === 0) {
        throw new RangeError("Division by zero");
    }
    return Math.trunc(dividend / divisor);
}

function mod(dividend: number, divisor: number): number {
    if (divisor === 0) {
        throw new RangeError("Division by zero");
    }
    return dividend % divisor;
}

const apps: Ref<AppItem[]> = ref([])
onMounted(async () => {
    try {

        const fileExists = await exists('apps.json', {
            baseDir: BaseDirectory.AppData,
        });
        if (!fileExists) throw new Error("Error, file dosent exist");
        const raw = await readTextFile('apps.json', {
            baseDir: BaseDirectory.AppData,
        });
        let RawApps = JSON.parse(raw) as RawAppItem[];
        for (const [index, app] of RawApps.entries()) {
            let temp: AppItem = {
                x: 4 * div(index, 16) + mod(index, 4),
                y: mod(div(index, 4), 4),
                w: app.w,
                h: app.h,
                name: app.name,
                icon: app.icon,
                exec: app.exec,
                i: index
            }
            apps.value.push(temp)
        }
    } catch (error) {
        console.error('Error loading apps:', error);
    }
});


function onLayoutUpdated(newLayout: AppItem[]) {
    console.log(newLayout)
}

const pages = computed(() => {
    if (apps.value.length === 0) return 0;
    return Math.ceil(( apps.value[apps.value.length - 1].i + 1 ) / 16)
    /* Explanation:
        >> Math.ceil(( apps.value[apps.value.length - 1].i + 1 ) / 16)

        Math.ceil: This function rounds up, so Math.ceil(3.4) = 3, Math.ceil(4.7) = 5

        apps.value[apps.value.length - 1]: apps.value is an array, length is used to find the last index
            so we can use the size of the array to find the value in the last index.:
                [3, 3, 3].length = 3, 3-1 = 2, index 2 will give us the last element
                [4, 5, 2, 3].length = 4, 4-1 = 3, index 3 will give us the last element
        
        .i + 1: .i gives us the index, i is 0-indexed, we need it to be 1-indexed, hence we add 1

        / 16: Each page has 16 elements, so diving by 16 will tell us exactly how many pages we need to store
            all the apps
    */
}

);
const colsPerPage = 4
const viewportWidth = ref(window.innerWidth)
const cols = computed(() => pages.value * colsPerPage)
const canvasWidth = computed(() => viewportWidth.value * pages.value)
const appsGrid = ref<HTMLElement | null>()
function handlePageSwitch() {
    if (appsGrid.value && appsGrid.value.scrollLeft > (canvasWidth.value + viewportWidth.value)) {
        appsGrid.value.scrollLeft = canvasWidth.value + viewportWidth.value ;
    }
}
</script>

<template>
    <div ref="appsGrid" @scrollend="" @scroll="handlePageSwitch" class="appGridParent">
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
                :key="item.i"Notifications
                :static="false"
            >
                <div class="app-wrap" :data-name="item.name" :data-exec="item.exec">
                    <img :src="item.icon" class="app-ico" draggable="false" @click="console.log(item.i)">
                </div>
            </GridItem>

        </GridLayout>
        <AppGrids />
    </div>
</template>

<style src="../styles//apps.css"></style>
<style src="../styles/panel.css"></style>
