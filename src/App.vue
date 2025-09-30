<script setup lang="ts">
import type { Document } from '@/types/document'
import { ref, nextTick } from 'vue'

import PageHeader from '@/components/PageHeader/PageHeader.vue'
import ContentView from '@/components/ContentView/ContentView.vue'
import SectionHeader from '@/components/SectionHeader/SectionHeader.vue'
import SearchForm from '@/components/SearchForm/SearchForm.vue'
import DocumentPreviewCard from '@/components/DocumentPreivewCard/DocumentPreviewCard.vue'
import DocumentDetailView from '@/components/DocumentView/DocumentDetailView.vue'
import { useDocumentsStore } from '@/stores/index'

const MOBILE_BREAKPOINT = 768
const SCROLL_OFFSET = 40

const documentsStore = useDocumentsStore()
const documentDetailRef = ref<HTMLElement>()

const isMobileDevice = (): boolean => {
  return window.innerWidth < MOBILE_BREAKPOINT
}

const scrollToDocumentDetail = async (): Promise<void> => {
  if (!isMobileDevice()) return

  await nextTick()

  if (documentDetailRef.value) {
    const elementTop = documentDetailRef.value.offsetTop
    const offset = SCROLL_OFFSET

    window.scrollTo({
      top: elementTop - offset,
      behavior: 'smooth',
    })
  }
}

const handleSearch = async (query: string): Promise<void> => {
  await documentsStore.searchDocuments(query)
}

const handleDocumentClick = async (document: Document) => {
  documentsStore.selectDocument(document)

  await scrollToDocumentDetail()
}
</script>

<template>
  <PageHeader />

  <ContentView>
    <template #sidebar>
      <div class="sections">
        <div class="sections__item">
          <SectionHeader> Поиск документа </SectionHeader>

          <SearchForm
            placeholder="Введите ID документа"
            :state="{ error: documentsStore.hasError, loading: documentsStore.isLoading }"
            @search="handleSearch"
          />
        </div>

        <div class="sections__item">
          <SectionHeader> Результаты </SectionHeader>

          <div class="results-list">
            <DocumentPreviewCard
              v-for="document in documentsStore.documents"
              :key="document.id"
              :document="document"
              :selected="documentsStore.selectedDocument?.id === document.id"
              @click="handleDocumentClick(document)"
            />
          </div>
        </div>
      </div>
    </template>

    <template #content>
      <div v-if="documentsStore.hasSelectedDocument" ref="documentDetailRef">
        <DocumentDetailView :document="documentsStore.selectedDocument!" />
      </div>

      <div v-else class="empty-state">Выберите документ, чтобы посмотреть его содержиое</div>
    </template>
  </ContentView>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/index.scss' as *;
@use '@/assets/styles/_mixins.scss' as mixins;
@use '@/assets/styles/_colors.scss' as *;

.sections {
  display: flex;
  flex-direction: column;
  gap: mixins.rem(29);
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: mixins.rem(18);
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: $color-text-secondary;
  font-size: mixins.rem(14);
}
</style>
