<template>
  <header class="header">
    <div class="header__container">
      <div class="header__content">
        <a href="/" class="header__logo"> MyApp </a>

        <div class="header__username">Username</div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: mixins.rem(41) 0 mixins.rem(35);

  @include mixins.from(sm) {
    padding: mixins.rem(25) 0;
  }

  &__container {
    @extend .container;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__logo {
    color: $color-text-primary;
    font-weight: 700;
    font-size: mixins.rem(32);
    line-height: 100%;

    @include mixins.from(sm) {
      font-size: mixins.rem(24);
    }
  }

  &__username {
    color: $color-text-primary;
    font-size: mixins.rem(16);
    line-height: 100%;
  }
}
</style>
