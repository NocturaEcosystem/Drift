<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core'
import { ref, computed, onMounted, type CSSProperties } from 'vue';
import Fuse from "fuse.js";


interface appsStructure {
    name: string,
    exec: string,
    desc: string,
    icon: string
}

const searchQuery = ref<string>("")
const defaultApp = ref<Record<string, appsStructure[]>>({})
const app_cubes = ref<HTMLElement | null>()
const pointer_state = ref<CSSProperties['pointerEvents']>('auto')

onMounted(async () => {
    let rawData: Record<string, appsStructure[]> = await invoke('get_apps')
    for (const category in rawData) {
        if (Array.isArray(rawData[category])) {
            rawData[category] = rawData[category].map(app => ({
                ...app,
                icon: app.icon ? `app-icon://localhost${app.icon}` : '/tauri.svg'
            }))
        }
    }
    rawData = Object.fromEntries(
        Object.entries(rawData).sort(([a], [b]) =>
            a.localeCompare(b)
        )
    )
    defaultApp.value = rawData
})

function listApps(event: MouseEvent) {
    const el = event.currentTarget as HTMLElement;
    if (!(el instanceof HTMLElement) && app_cubes) return;
    if (el.classList.contains("zoom")) {
        el.classList.remove("zoom")
        zoom.value = "None"
        pointer_state.value = 'auto'
        el.style.removeProperty('pointer-events');
    } else {
        el.classList.add("zoom")
        el.style.pointerEvents = 'auto'
        pointer_state.value = 'none'
        if (el.dataset.catagory) {
            zoom.value = el.dataset.catagory
        }
    }
}

let zoom = ref("None") // alue for no zoomed 

const apps = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (query === "") {
        return defaultApp.value
    }

    const res: Record<string, appsStructure[]> = {}
    const fuseOptions = {
        keys: ['name'],
        threshold: 0.4
    }

    for (const [catName, catArr] of Object.entries(defaultApp.value)) {
        const fuse = new Fuse(catArr, fuseOptions)
        const searchResult = fuse.search(query)
        const filter = searchResult.map((result) => result.item)
        if (filter.length !== 0) {
            res[catName] = filter
        }
    }
    return res
})

const displayApps = computed(() => { // This will store apps that would be displayed
    const res: Record<string, appsStructure[]> = {}
    for (const [catagoryName, appList] of Object.entries(apps.value)) {
        if (appList.length != 0) {
            if (catagoryName === zoom.value) {
                res[catagoryName] = appList
            } else {
                res[catagoryName] = [appList[0]]
            }
        }
    }
    return res
})
</script>

<template>
    <div class="global-app-grid" :style="{ pointerEvents: pointer_state }">
        <div class="search-bar">
            <input style='all: unset; margin-left: 12px; width: 100%;' placeholder="Search..." v-model="searchQuery"/>
        </div>
        <div class="app-cubes" ref="app_cubes">
            <template v-for="(appList, categoryName) in displayApps" :key="categoryName">
                <div v-if="appList && appList.length > 0" class="app-cube" :data-catagory="categoryName" @click="listApps($event)">
                    <div v-if="zoom == 'None'" class="app-grid-title">{{ categoryName }}</div>
                    <template v-for="app in appList">
                        <img :src="app.icon" class="app-grid-icon"/>
                    </template>
                </div>
            </template>
        </div>
    </div>
</template>

<style src="../styles/vars.css"></style>
<style src="../styles/appGrids.css"></style>
