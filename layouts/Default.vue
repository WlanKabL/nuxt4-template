<template>
    <div class="flex min-h-screen flex-col bg-white dark:bg-black">
        <!-- Main Content -->
        <main class="flex-1">
            <slot />
        </main>
    </div>
</template>

<script setup lang="ts">
useSettingsStore();
</script>
