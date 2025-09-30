<template>
  <main class="content-view">
    <div class="content-view__container">
      <div class="content-view__wrapper">
        <div class="content-view__sidebar">
          <slot name="sidebar" />
        </div>

        <div class="content-view__content">
          <slot name="content" />
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss">
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.content-view {
  &__container {
    @extend .container;
  }

  &__wrapper {
    display: flex;
    height: calc(100vh - mixins.rem(160));
    overflow-x: auto;
    border-radius: mixins.rem(10);
    box-shadow: 0 0 mixins.rem(10) 0 rgba(0, 0, 0, 0.1);

    @include mixins.from(sm) {
      flex-direction: column;
      height: auto;
      overflow-x: visible;
    }
  }

  &__sidebar {
    padding: mixins.rem(27) mixins.rem(22) mixins.rem(27) mixins.rem(20);
    overflow-y: auto;
    background-color: $color-background-sidebar;

    @include mixins.to(sm) {
      flex: 0 0 mixins.rem(282);
    }
  }

  &__content {
    flex-grow: 1;
    padding: mixins.rem(30);
    overflow-y: auto;
    background-color: $color-background-content;
  }
}
</style>
