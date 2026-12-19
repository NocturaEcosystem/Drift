<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { appDataDir, join } from '@tauri-apps/api/path';
import { BaseDirectory, exists, readTextFile } from '@tauri-apps/plugin-fs';

const panel = ref<any>(null);
let interval: number;

const PANELSETTINGPATH = ref('')

onMounted(async () => {
    let prevRaw = '';

    async function checkUpdate() {
        const fileExists = await exists('panel.json', {
            baseDir: BaseDirectory.AppData,
        });
        if (!fileExists) return;

        const raw = await readTextFile('panel.json', {
            baseDir: BaseDirectory.AppData,
        });

        if (raw !== prevRaw) {
            prevRaw = raw;
            panel.value = JSON.parse(raw);
        }
    }

    const fullPath = await join(await appDataDir(), 'panel.json');
    console.log('Reading from:', fullPath);

    await checkUpdate();
    interval = window.setInterval(checkUpdate, 5000);
});

onUnmounted(() => {
    clearInterval(interval);
});
</script>

<template>
    <div class="dock">
        <div v-for="app in panel"
            :key="app.id"
            class="app-wrap"
            :data-name="app.name"
            :data-exec="app.exec"
        >
            <img class="app-ico" :src="app.icon">
        </div>
    </div>
</template>

<style src="../styles/panel.css"></style>
