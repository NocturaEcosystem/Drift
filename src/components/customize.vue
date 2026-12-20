<script setup lang="ts">
import { open } from '@tauri-apps/plugin-dialog';
import { mkdir, copyFile, readFile } from '@tauri-apps/plugin-fs';
import { join, appDataDir } from '@tauri-apps/api/path';

async function selectBg() {
    try {
        const file = await open({ 
            multiple: false,
            directory: false,
            title: "Select a file",
            filters: [{
                name: "Images",
                extensions: ["png"],
            },],
        });
        if (file) {
            console.log("Selected file:", file);
            const assetsDir = await join(await appDataDir(), 'assets')
            await mkdir(assetsDir, { recursive: true })

            const destination = await join(assetsDir, 'bg.png')
            await copyFile(file, destination)
            updateBackground(destination)
        }

    } catch (error) {
        console.error("Failed to open file dialog:", error);
    }
}

async function updateBackground(d: string) {

    const bytes = await readFile(d);
    const blob = new Blob([bytes], { type: "image/png" });
    const url = URL.createObjectURL(blob);

    document.body.style.backgroundImage = `url("${url}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundColor = "";
    
}
</script>

<template>
    <div class="dock">
        <button @click="selectBg()">
            Change background <!-- This will have an icon instead, this jsut for functionality-->
        </button>
    </div>
</template>

<style src="../styles/customize.css"></style>
<style src="../styles/panel.css"></style>
