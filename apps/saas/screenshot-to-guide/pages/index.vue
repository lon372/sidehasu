<template>
  <main>
    <!-- Hero -->
    <section class="bg-white">
      <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            スクショから<span class="text-indigo-600">チュートリアル</span>を自動生成
          </h1>
          <p class="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            スクリーンショットをアップロードするだけ。AIがステップバイステップのマニュアルを自動作成。
            サポート、研修、ナレッジ共有を劇的に効率化します。
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-6">
            <NuxtLink
              to="/signup"
              class="rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              無料で始める
            </NuxtLink>
            <a href="#demo" class="text-base font-semibold text-gray-900">
              デモを見る <span aria-hidden="true">→</span>
            </a>
          </div>
          <p class="mt-4 text-sm text-gray-500">無料プラン: 月5枚まで • クレジットカード不要</p>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="py-24 bg-gray-50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900">3ステップで完成</h2>
          <p class="mt-4 text-lg text-gray-600">面倒なマニュアル作成を自動化</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white rounded-lg p-8 shadow-sm">
            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📸</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">1. スクショをアップロード</h3>
            <p class="mt-2 text-gray-600">ドラッグ&ドロップで複数枚のスクリーンショットをアップロード</p>
          </div>
          <div class="bg-white rounded-lg p-8 shadow-sm">
            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">🤖</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">2. AIが自動解析</h3>
            <p class="mt-2 text-gray-600">画像から操作内容を解析し、ステップバイステップのガイドを生成</p>
          </div>
          <div class="bg-white rounded-lg p-8 shadow-sm">
            <div class="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span class="text-2xl">📄</span>
            </div>
            <h3 class="text-lg font-semibold text-gray-900">3. ガイドを共有</h3>
            <p class="mt-2 text-gray-600">URLで共有、PDFエクスポート、チーム内ナレッジベースに活用</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="py-24 bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900">シンプルな料金プラン</h2>
          <p class="mt-4 text-lg text-gray-600">無料で始めて、必要に応じてアップグレード</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <!-- Free -->
          <div class="border border-gray-200 rounded-lg p-8">
            <h3 class="text-lg font-semibold text-gray-900">Free</h3>
            <p class="mt-2 text-3xl font-bold text-gray-900">¥0</p>
            <p class="text-gray-500">永久無料</p>
            <ul class="mt-6 space-y-3">
              <li class="flex items-center text-gray-600">月5枚まで</li>
              <li class="flex items-center text-gray-600">基本的なエクスポート</li>
              <li class="flex items-center text-gray-600">URL共有</li>
            </ul>
            <NuxtLink to="/signup" class="mt-8 block w-full rounded-md border border-gray-300 px-4 py-2 text-center font-medium text-gray-700 hover:bg-gray-50">
              無料で始める
            </NuxtLink>
          </div>
          <!-- Pro -->
          <div class="border-2 border-indigo-600 rounded-lg p-8 relative">
            <span class="absolute -top-3 left-4 bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">Popular</span>
            <h3 class="text-lg font-semibold text-gray-900">Pro</h3>
            <p class="mt-2 text-3xl font-bold text-gray-900">¥980<span class="text-base font-normal text-gray-500">/月</span></p>
            <ul class="mt-6 space-y-3">
              <li class="flex items-center text-gray-600">無制限</li>
              <li class="flex items-center text-gray-600">PDFエクスポート</li>
              <li class="flex items-center text-gray-600">カスタムドメイン</li>
              <li class="flex items-center text-gray-600">優先サポート</li>
            </ul>
            <NuxtLink to="/signup" class="mt-8 block w-full rounded-md bg-indigo-600 px-4 py-2 text-center font-medium text-white hover:bg-indigo-700">
              始める
            </NuxtLink>
          </div>
          <!-- Team -->
          <div class="border border-gray-200 rounded-lg p-8">
            <h3 class="text-lg font-semibold text-gray-900">Team</h3>
            <p class="mt-2 text-3xl font-bold text-gray-900">¥2,980<span class="text-base font-normal text-gray-500">/月</span></p>
            <ul class="mt-6 space-y-3">
              <li class="flex items-center text-gray-600">Proの全機能</li>
              <li class="flex items-center text-gray-600">チーム共有</li>
              <li class="flex items-center text-gray-600">APIアクセス</li>
              <li class="flex items-center text-gray-600">管理ダッシュボード</li>
            </ul>
            <NuxtLink to="/signup" class="mt-8 block w-full rounded-md border border-gray-300 px-4 py-2 text-center font-medium text-gray-700 hover:bg-gray-50">
              問い合わせ
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-indigo-600">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-white">今すぐ始めましょう</h2>
        <p class="mt-4 text-lg text-indigo-100">クレジットカード不要。30秒でアカウント作成。</p>
        <NuxtLink
          to="/signup"
          class="mt-8 inline-block rounded-md bg-white px-8 py-3 text-base font-semibold text-indigo-600 hover:bg-indigo-50"
        >
          無料でアカウント作成
        </NuxtLink>
      </div>
    </section>
  </main>
</template>
