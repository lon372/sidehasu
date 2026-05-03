<template>
  <footer class="border-t border-gray-200 bg-white">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
        <div>
          <h3 class="text-sm font-semibold text-gray-900">Product</h3>
          <ul class="mt-4 space-y-3">
            <li><a href="#features" class="text-sm text-gray-600 hover:text-gray-900">Features</a></li>
            <li><a href="#pricing" class="text-sm text-gray-600 hover:text-gray-900">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-gray-900">Company</h3>
          <ul class="mt-4 space-y-3">
            <li><a href="/blog" class="text-sm text-gray-600 hover:text-gray-900">Blog</a></li>
            <li><a href="/about" class="text-sm text-gray-600 hover:text-gray-900">About</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-gray-900">Legal</h3>
          <ul class="mt-4 space-y-3">
            <li><a href="/privacy" class="text-sm text-gray-600 hover:text-gray-900">Privacy</a></li>
            <li><a href="/terms" class="text-sm text-gray-600 hover:text-gray-900">Terms</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-gray-900">TinyForge</h3>
          <p class="mt-4 text-sm text-gray-600">小さく始めて、大きく育てる。</p>
        </div>
      </div>
      <div class="mt-12 border-t border-gray-200 pt-8">
        <p class="text-center text-sm text-gray-500">&copy; {{ new Date().getFullYear() }} TinyForge. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>
