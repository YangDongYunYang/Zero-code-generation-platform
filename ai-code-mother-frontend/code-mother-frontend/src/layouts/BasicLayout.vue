<template>
  <a-layout class="basic-layout">
    <a-layout-header class="basic-layout-header">
      <GlobalHeader />
    </a-layout-header>
    <a-layout-content class="basic-layout-content">
      <RouterView />
    </a-layout-content>
    <a-layout-footer class="basic-layout-footer">
    </a-layout-footer>
  </a-layout>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import GlobalHeader from '@/components/GlobalHeader.vue'

</script>

<style scoped>
.basic-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.basic-layout-header {
  flex-shrink: 0;
  padding: 0;
  height: 64px;
  line-height: 64px;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.basic-layout-content {
  flex: 1;
  padding: 24px;
  background: #f5f5f5;
}

.basic-layout-footer {
  flex-shrink: 0;
  padding: 0;
  background: #fff;
}

@media (max-width: 768px) {
  .basic-layout-content {
    padding: 16px;
  }
}
</style>
