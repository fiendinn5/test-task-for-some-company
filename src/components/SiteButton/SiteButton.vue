<script setup lang="ts">
defineProps<{
  severity?: 'danger'
}>()
</script>

<template>
  <button :class="['site-button', { 'site-button-danger': severity === 'danger' }]">
    <slot />
  </button>
</template>

<style scoped lang="scss">
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.site-button {
  height: mixins.rem(31);
  padding: 0 mixins.rem(28);
  color: $color-primary;
  font-size: mixins.rem(14);
  border: mixins.rem(1) solid $color-primary;
  border-radius: mixins.rem(8);

  &:active {
    opacity: 0.7;
  }

  &-danger {
    color: $color-error;
    border-color: $color-error;
  }
}
</style>
