<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ISearchFormProps, ISearchFormEmits } from './types'

interface Props extends ISearchFormProps {}

const DEFAULT_QUERY = ''
const DEBOUNCE_TIME = 200

const props = withDefaults(defineProps<Props>(), {
  state: () => ({ error: false, loading: false }),
  placeholder: 'Поиск',
})

const emit = defineEmits<ISearchFormEmits>()

const query = ref(DEFAULT_QUERY)
let debounceTimer: number | null = null

const performSearch = () => {
  if (query.value.trim()) {
    emit('search', query.value.trim())
  }
}

const handleInput = () => {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
  }

  debounceTimer = setTimeout(() => {
    performSearch()
  }, DEBOUNCE_TIME)
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }
    performSearch()
  }
}

watch(query, handleInput)
</script>

<template>
  <div
    class="search-form"
    :class="{
      'search-form--error': props.state?.error,
      'search-form--loading': props.state?.loading,
    }"
  >
    <div class="search-form__input-wrapper">
      <input
        v-model="query"
        type="text"
        :placeholder="props.placeholder"
        class="search-form__input"
        @keydown="handleKeydown"
      />
      <div v-if="props.state?.loading" class="search-form__loader"></div>
    </div>
    <div v-if="props.state?.error" class="search-form__error">Ошибка поиска</div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.search-form {
  width: 100%;

  &__input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  &__input {
    width: 100%;
    padding: mixins.rem(16) mixins.rem(24);
    border: mixins.rem(1) solid $color-border;
    border-radius: mixins.rem(8);
    font-size: mixins.rem(14);
    transition: all 0.2s ease;

    &:focus {
      outline: none;
      border-color: $color-primary;
    }

    &:disabled {
      background-color: $color-background-secondary;
      cursor: not-allowed;
      opacity: 0.6;
    }

    &::placeholder {
      color: $color-text-secondary;
    }
  }

  &__loader {
    position: absolute;
    right: mixins.rem(16);
    width: mixins.rem(20);
    height: mixins.rem(20);
    border: mixins.rem(2) solid $color-border;
    border-top: mixins.rem(2) solid $color-primary;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  &__error {
    margin-top: mixins.rem(8);
    padding: mixins.rem(8) mixins.rem(12);
    background-color: rgba($color-error, 0.1);
    color: $color-error;
    border-radius: mixins.rem(4);
    font-size: mixins.rem(14);
  }

  &--error {
    .search-form__input {
      border-color: $color-error;

      &:focus {
        border-color: $color-error;
        box-shadow: 0 0 0 mixins.rem(3) rgba($color-error, 0.1);
      }
    }
  }

  &--loading {
    .search-form__input {
      padding-right: mixins.rem(48);
    }
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
