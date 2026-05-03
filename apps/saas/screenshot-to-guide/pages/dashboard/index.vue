<template>
  <div class="min-h-screen bg-gray-50">
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-900">ダッシュボード</h1>
        <p class="text-gray-600">あなたのガイド一覧</p>
      </div>

      <!-- Usage Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-lg p-6 shadow-sm">
          <p class="text-sm text-gray-500">今月の使用量</p>
          <p class="text-3xl font-bold text-gray-900 mt-1">{{ usage.used }} / {{ usage.limit }}</p>
          <div class="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              class="bg-indigo-600 h-2 rounded-full transition-all"
              :style="{ width: `${(usage.used / usage.limit) * 100}%` }"
            ></div>
          </div>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-sm">
          <p class="text-sm text-gray-500">作成したガイド数</p>
          <p class="text-3xl font-bold text-gray-900 mt-1">{{ totalGuides }}</p>
        </div>
        <div class="bg-white rounded-lg p-6 shadow-sm">
          <p class="text-sm text-gray-500">プラン</p>
          <p class="text-3xl font-bold text-gray-900 mt-1">{{ plan }}</p>
        </div>
      </div>

      <!-- Create New Guide Button -->
      <div class="mb-6">
        <NuxtLink
          to="/dashboard/guides/new"
          class="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          新しいガイドを作成
        </NuxtLink>
      </div>

      <!-- Guides List -->
      <div v-if="guides.length === 0" class="bg-white rounded-lg p-12 text-center shadow-sm">
        <p class="text-gray-500">まだガイドがありません</p>
        <p class="text-sm text-gray-400 mt-1">スクリーンショットをアップロードして最初のガイドを作成しましょう</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="guide in guides"
          :key="guide.id"
          class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
        >
          <div class="aspect-video bg-gray-100 relative">
            <img :src="guide.thumbnail" :alt="guide.title" class="w-full h-full object-cover" />
            <span class="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {{ guide.steps }} steps
            </span>
          </div>
          <div class="p-4">
            <h3 class="font-semibold text-gray-900 truncate">{{ guide.title }}</h3>
            <p class="text-sm text-gray-500 mt-1">{{ formatDate(guide.createdAt) }}</p>
            <div class="mt-3 flex gap-2">
              <NuxtLink :to="`/dashboard/guides/${guide.id}`" class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                編集
              </NuxtLink>
              <a :href="`/g/${guide.id}`" target="_blank" class="text-sm text-gray-600 hover:text-gray-700">
                共有
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Placeholder data - will be replaced with Supabase fetch
const usage = ref({ used: 2, limit: 5 })
const plan = ref('Free')
const totalGuides = ref(2)

const guides = ref([
  {
    id: 'demo-1',
    title: 'Googleアカウントの作成方法',
    thumbnail: '/images/placeholder.png',
    steps: 8,
    createdAt: '2026-05-02',
  },
  {
    id: 'demo-2',
    title: 'Slackチャンネルの作り方',
    thumbnail: '/images/placeholder.png',
    steps: 5,
    createdAt: '2026-05-01',
  },
])

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('ja-JP')
}

useHead({
  title: 'ダッシュボード | TinyForge',
})
</script>
