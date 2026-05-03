<template>
  <header class="border-b border-gray-200 bg-white">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="text-xl font-bold text-indigo-600">TinyForge</span>
          <span class="rounded bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">Screenshot-to-Guide</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-8">
          <a href="#features" class="text-sm text-gray-600 hover:text-gray-900">Features</a>
          <a href="#pricing" class="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
          <a href="#blog" class="text-sm text-gray-600 hover:text-gray-900">Blog</a>
        </nav>

        <div class="flex items-center gap-4">
          <NuxtLink to="/login" class="text-sm text-gray-600 hover:text-gray-900">Login</NuxtLink>
          <NuxtLink
            to="/signup"
            class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Get Started Free
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>
