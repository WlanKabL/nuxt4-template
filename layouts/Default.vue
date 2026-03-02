<template>
    <div class="flex min-h-screen flex-col bg-white dark:bg-black">
        <!-- Header -->
        <AppHeader />

        <!-- Main Content -->
        <main class="flex-1">
            <slot />
        </main>

        <!-- Footer -->
        <AppFooter />
    </div>
</template>

<script setup lang="ts">
// Store auto-initializes
useSettingsStore();
</script>
