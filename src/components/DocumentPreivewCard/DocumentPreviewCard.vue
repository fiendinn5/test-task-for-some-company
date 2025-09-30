<script setup lang="ts">
import type { Document } from '@/types/document'
import { getFormattedTextSize } from '@/utils/textSize'

defineProps<{
  document: Document
  selected: boolean
}>()
</script>

<template>
  <button
    aria-label="Открыть документ"
    class="document-preview-card"
    :class="{ 'document-preview-card--selected': selected }"
    @click="$emit('click', document)"
  >
    <div class="document-preview-card__image">
      <img v-if="document.image" :src="document.image" :alt="document.name" />
    </div>

    <div class="document-preview-card__content">
      <h3 class="document-preview-card__title">
        {{ document.name }}
      </h3>

      <div class="document-preview-card__description">
        {{ getFormattedTextSize(document.description) }}
      </div>
    </div>
  </button>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.document-preview-card {
  display: flex;
  border-radius: mixins.rem(10);
  overflow: hidden;
  box-shadow: 0 0 mixins.rem(10) 0px rgba(0, 0, 0, 0.1);
  cursor: pointer;

  &--selected {
    transform: translateX(mixins.rem(2));

    .document-preview-card {
      &__content {
        background-color: $color-primary;
      }

      &__title,
      &__description {
        color: $color-white;
      }
    }
  }

  &__image {
    flex: 0 0 mixins.rem(70);
    height: mixins.rem(70);
    font-size: mixins.rem(8);
    border-right: mixins.rem(1) solid $color-border-light;
    border-radius: mixins.rem(10);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__content {
    flex: 1;
    padding: mixins.rem(15);
    text-align: left;
  }

  &__title {
    margin: 0;
    font-size: mixins.rem(14);
    font-weight: 600;
    line-height: 100%;
  }

  &__description {
    margin: mixins.rem(6) 0 0;
    color: $color-text-secondary;
    font-size: mixins.rem(14);
    line-height: 100%;
  }
}
</style>
