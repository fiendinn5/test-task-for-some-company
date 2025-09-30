<template>
  <h3 class="title">
    <slot />
  </h3>
</template>

<style scoped lang="scss">
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;

.title {
  margin: 0 0 mixins.rem(14);
  font-weight: 600;
  font-size: mixins.rem(16);
  line-height: 140%;
}
</style>