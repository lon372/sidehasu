<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-2xl font-bold text-indigo-600">TinyForge</NuxtLink>
        <h2 class="mt-4 text-2xl font-bold text-gray-900">無料アカウントを作成</h2>
        <p class="mt-2 text-gray-600">クレジットカード不要 • 月5枚まで無料</p>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-8">
        <form @submit.prevent="handleSignup" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">名前</label>
            <input v-model="name" type="text" required class="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">メールアドレス</label>
            <input v-model="email" type="email" required class="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">パスワード（6文字以上）</label>
            <input v-model="password" type="password" required minlength="6" class="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <button type="submit" class="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            アカウントを作成
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-gray-600">
          すでにアカウントをお持ちの方は <NuxtLink to="/login" class="text-indigo-600 hover:text-indigo-700 font-medium">ログイン</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const name = ref('')
const email = ref('')
const password = ref('')

async function handleSignup() {
  // TODO: Implement Supabase auth
  // const { error } = await supabase.auth.signUp({ email: email.value, password: password.value, options: { data: { name: name.value } } })
  // if (!error) navigateTo('/dashboard')
  alert('サインアップ機能は開発中です')
}

useHead({ title: '新規登録 | TinyForge' })
</script>
