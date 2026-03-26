<script setup lang="ts">
const cards = useModuleCards()

function badgeClass(status: string) {
  if (status.includes('规划')) return 'warn'
  if (status.includes('预留')) return 'olive'
  if (status.includes('结构')) return 'slate'
  return ''
}
</script>

<template>
  <aside class="home-modules">
    <NuxtLink
      v-for="card in cards"
      :key="card.to"
      :to="card.to"
      class="simple-card home-modules__card"
    >
      <div>
        <small>{{ card.label }}</small>
        <h3>{{ card.title }}</h3>
        <p>{{ card.description }}</p>
      </div>
      <span class="status-badge" :class="badgeClass(card.status)">{{ card.status }}</span>
    </NuxtLink>
  </aside>
</template>

<style scoped>
.home-modules {
  display: grid;
  grid-template-rows: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.home-modules__card {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: start;
}

.home-modules__card h3 {
  font-size: 24px;
}
</style>
