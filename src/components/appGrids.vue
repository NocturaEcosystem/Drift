<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core'
import { ref, computed, onMounted } from 'vue';
import Fuse from "fuse.js";


interface appsStructure {
    name: string,
    exec: string,
    desc: string,
    icon: string
}

const searchQuery = ref<string>("")
const allApps = ref<Record<string, appsStructure[]>>({});
let defaultApp: Record<string, appsStructure[]> = {};
let apps = ref<Record<string, appsStructure[]>>({});



onMounted(async() => {
    let rawData: Record<string, appsStructure[]> = await invoke('get_apps');
    for (const category in rawData) {
        if (Array.isArray(rawData[category])) {
            rawData[category] = rawData[category].map(app => ({
            ...app,
            icon: app.icon ? `app-icon://localhost${app.icon}` : '/tauri.svg'
            }));
        }
    }
    rawData = Object.fromEntries(
        Object.entries(rawData).sort(([a], [b]) =>
            a.localeCompare(b)
        )
    );
    defaultApp = rawData
    apps.value = rawData
})

apps = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (query == "") {
        return defaultApp
    }
    let res: Record<string, appsStructure[]> = {};
    for (const [catName, catArr] of Object.entries(defaultApp)) {
        const option = {
            keys: ['name'],
            threshold: 0.4
        }
        const fuse = new Fuse(catArr, option)
        const searchResult = fuse.search(query)
        const filter = searchResult.map((result) => result.item)
        if (filter.length != 0) {
            res[catName] = filter
        }
    }
    return res
})
</script>

<template>
    <div class="global-app-grid">
        <div class="search-bar">
            <input style='all: unset; margin-left: 12px; width: 100%;' placeholder="Search..." v-model="searchQuery"/>
        </div>
        <div class="app-cubes">
            <template v-for="(appList, categoryName) in apps" :key="categoryName">
                <div v-if="appList && appList.length > 0" class="app-cube">
                    <div class="app-grid-title">{{ categoryName }}</div>
                    <img :src="appList[0].icon" class="app-grid-icon"/>
                </div>
            </template>
        </div>
    </div>
</template>

<style src="../styles/vars.css"></style>
<style src="../styles/appGrids.css"></style>
