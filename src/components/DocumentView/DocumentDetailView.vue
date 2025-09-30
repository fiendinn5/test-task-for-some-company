<script setup lang="ts">
import type { Document } from '@/types/document'
import SectionHeader from '@/components/SectionHeader/SectionHeader.vue'
import SiteButton from '@/components/SiteButton/SiteButton.vue'

const props = defineProps<{
  document: Document
}>()

const downloadDocument = () => {
  const element = document.createElement('a')
  const file = new Blob([props.document.description], { type: 'text/plain' })

  element.href = URL.createObjectURL(file)
  element.download = `${props.document.name}.txt`
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)

  URL.revokeObjectURL(element.href)
}
</script>

<template>
  <div class="document-detail-view">
    <div class="document-detail-view__image">
      <img :src="document.image" :alt="document.name" />
    </div>

    <div class="document-detail-view__info">
      <h2 class="document-detail-view__title">{{ document.name }}</h2>

      <div class="document-detail-view__control">
        <SiteButton @click="downloadDocument">Скачать</SiteButton>
        <SiteButton severity="danger">Удалить</SiteButton>
      </div>

      <div class="document-detail-view__header">
        <SectionHeader>Описание:</SectionHeader>
      </div>

      <div class="document-detail-view__description">
        {{ document.description }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.document-detail-view {
  display: flex;
  gap: 0 mixins.rem(61);

  @include mixins.from(xl) {
    flex-direction: column;
    gap: mixins.rem(30);
  }

  &__image {
    max-width: 100%;

    @include mixins.from(xl) {
      max-width: mixins.rem(424);
    }

    @include mixins.to(xl) {
      flex: 0 0 mixins.rem(424);
    }

    img {
      width: 100%;
      height: auto;
    }
  }

  &__title {
    margin: 0 0 mixins.rem(14);
    color: $color-text-primary;
    font-weight: 600;
    font-size: mixins.rem(16);
  }

  &__control {
    display: flex;
    gap: mixins.rem(17);
    margin: 0 0 mixins.rem(47);
  }

  &__description {
    color: $color-text-secondary;
    font-size: mixins.rem(14);
    line-height: 120%;
  }
}
</style>
