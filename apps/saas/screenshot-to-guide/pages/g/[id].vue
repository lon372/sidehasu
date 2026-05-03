<template>
  <div class="min-h-screen bg-white">
    <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="mb-8 pb-6 border-b">
        <p class="text-sm text-indigo-600 font-medium">Powered by TinyForge</p>
        <h1 class="text-3xl font-bold text-gray-900 mt-2">{{ guide.title }}</h1>
      </div>

      <div class="space-y-10">
        <div
          v-for="(step, index) in guide.steps"
          :key="index"
          class="flex gap-6"
        >
          <div class="flex-shrink-0">
            <span class="flex items-center justify-center w-10 h-10 bg-indigo-600 text-white rounded-full font-bold">
              {{ index + 1 }}
            </span>
          </div>
          <div class="flex-1">
            <img :src="step.image" :alt="`Step ${index + 1}`" class="rounded-lg border mb-3" />
            <p class="text-gray-700">{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div class="mt-16 pt-8 border-t text-center">
        <p class="text-gray-500 text-sm">このガイドは <NuxtLink to="/" class="text-indigo-600 hover:underline">TinyForge</NuxtLink> で作成されました</p>
        <NuxtLink to="/signup" class="mt-4 inline-block rounded-md bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          無料でガイドを作成する
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Placeholder - will fetch from Supabase
const guide = ref({
  title: 'Googleアカウントの作成方法',
  steps: [
    { image: '/images/placeholder.png', description: 'Googleのホームページ（google.com）にアクセスします。' },
    { image: '/images/placeholder.png', description: '右上の「ログイン」ボタンをクリックします。' },
    { image: '/images/placeholder.png', description: '「アカウントを作成」リンクをクリックします。' },
  ],
})

useHead({
  title: `${guide.value.title} | TinyForge`,
})
</script>
