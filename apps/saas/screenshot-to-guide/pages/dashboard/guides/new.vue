<template>
  <div class="min-h-screen bg-gray-50">
    <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="mb-8">
        <NuxtLink to="/dashboard" class="text-sm text-gray-600 hover:text-gray-900">← ダッシュボードに戻る</NuxtLink>
        <h1 class="text-2xl font-bold text-gray-900 mt-2">新しいガイドを作成</h1>
        <p class="text-gray-600">スクリーンショットをアップロードしてください</p>
      </div>

      <!-- Upload Area -->
      <div
        class="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-indigo-500 transition-colors cursor-pointer"
        :class="{ 'border-indigo-500 bg-indigo-50': isDragging }"
        @dragover.prevent="isDragging = true"
        @dragleave="isDragging = false"
        @drop.prevent="handleDrop"
        @click="$refs.fileInput.click()"
      >
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          multiple
          class="hidden"
          @change="handleFiles"
        />
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
        <p class="mt-4 text-sm text-gray-600">ドラッグ&ドロップまたはクリックしてアップロード</p>
        <p class="mt-1 text-xs text-gray-500">PNG, JPG, WEBP 対応</p>
      </div>

      <!-- Preview -->
      <div v-if="files.length > 0" class="mt-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">アップロードした画像 ({{ files.length }}枚)</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="(file, index) in files" :key="index" class="relative group">
            <img :src="file.preview" class="w-full aspect-video object-cover rounded-lg" />
            <button
              @click="removeFile(index)"
              class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
            <span class="absolute bottom-1 left-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">Step {{ index + 1 }}</span>
          </div>
        </div>
      </div>

      <!-- Title Input -->
      <div v-if="files.length > 0" class="mt-8">
        <label class="block text-sm font-medium text-gray-700 mb-2">ガイドのタイトル</label>
        <input
          v-model="title"
          type="text"
          placeholder="例: Googleアカウントの作成方法"
          class="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <!-- Submit -->
      <div v-if="files.length > 0" class="mt-8 flex justify-end gap-4">
        <NuxtLink
          to="/dashboard"
          class="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          キャンセル
        </NuxtLink>
        <button
          @click="generateGuide"
          :disabled="isGenerating || !title"
          class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isGenerating ? '生成中...' : 'ガイドを生成' }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="isGenerating" class="mt-8 text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
        <p class="mt-4 text-gray-600">AIがガイドを生成しています...</p>
        <p class="text-sm text-gray-500">画像の解析とステップの抽出を行っています</p>
      </div>

      <!-- Result -->
      <div v-if="generatedGuide" class="mt-8 bg-white rounded-lg p-8 shadow-sm">
        <h2 class="text-xl font-bold text-gray-900 mb-4">{{ generatedGuide.title }}</h2>
        <div class="space-y-6">
          <div
            v-for="(step, index) in generatedGuide.steps"
            :key="index"
            class="flex gap-4"
          >
            <span class="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
              {{ index + 1 }}
            </span>
            <div>
              <img :src="step.image" class="w-full max-w-md rounded-lg mb-2" />
              <p class="text-gray-700">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface FileWithPreview {
  file: File
  preview: string
}

const isDragging = ref(false)
const files = ref<FileWithPreview[]>([])
const title = ref('')
const isGenerating = ref(false)
const generatedGuide = ref<null | { title: string; steps: { image: string; description: string }[] }>(null)

function handleDrop(event: DragEvent) {
  isDragging.value = false
  const droppedFiles = event.dataTransfer?.files
  if (droppedFiles) addFiles(droppedFiles)
}

function handleFiles(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files) addFiles(input.files)
}

function addFiles(fileList: FileList) {
  for (const file of Array.from(fileList)) {
    if (file.type.startsWith('image/')) {
      files.value.push({
        file,
        preview: URL.createObjectURL(file),
      })
    }
  }
}

function removeFile(index: number) {
  URL.revokeObjectURL(files.value[index].preview)
  files.value.splice(index, 1)
}

async function generateGuide() {
  if (!title.value || files.value.length === 0) return

  isGenerating.value = true

  try {
    // TODO: Replace with actual API call to OpenAI Vision
    // const result = await $fetch('/api/guides/generate', { ... })

    // Placeholder: simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))

    generatedGuide.value = {
      title: title.value,
      steps: files.value.map(f => ({
        image: f.preview,
        description: 'AIが生成した説明文がここに入ります。画像の内容を解析して、各ステップの詳細を自動生成します。',
      })),
    }
  } catch (error) {
    console.error('Failed to generate guide:', error)
  } finally {
    isGenerating.value = false
  }
}

useHead({
  title: 'ガイドを作成 | TinyForge',
})
</script>
