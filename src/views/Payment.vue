<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-8">
    <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- ページタイトル -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">お支払い</h1>
        <p class="text-gray-600">ご注文内容をご確認の上、お支払いをお願いします</p>
      </div>

      <!-- 注文情報カード -->
      <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800 mb-6 flex items-center">
          <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            ></path>
          </svg>
          ご注文詳細
        </h3>

        <!-- 注文番号 -->
        <div class="flex justify-between items-center py-4 border-b border-gray-100">
          <span class="text-gray-600 font-medium">ご注文番号：</span>
          <span class="text-lg font-bold text-gray-800">{{ orderNumber }}</span>
        </div>

        <!-- 支払方法 -->
        <div class="flex justify-between items-center py-4 border-b border-gray-100">
          <span class="text-gray-600 font-medium">お支払い方法：</span>
          <div class="flex items-center">
            <span class="text-2xl mr-2">{{ paymentIcon }}</span>
            <span class="text-lg font-semibold text-gray-800">{{ paymentMethodName }}</span>
          </div>
        </div>

        <!-- 支払金額 -->
        <div class="flex justify-between items-center py-4 border-b border-gray-100">
          <span class="text-gray-600 font-medium">お支払い金額：</span>
          <span class="text-2xl font-bold text-red-600">¥{{ paymentAmount }}</span>
        </div>

        <!-- 注文時間 -->
        <div class="flex justify-between items-center py-4">
          <span class="text-gray-600 font-medium">ご注文日時：</span>
          <span class="text-lg font-medium text-gray-800">{{ formattedOrderTime }}</span>
        </div>
      </div>

      <!-- 支払説明 -->
      <div v-if="payType == 1" class="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div class="flex items-start">
          <svg class="w-5 h-5 text-blue-600 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <div>
            <h4 class="text-blue-800 font-semibold mb-1">カウンターでのお支払い</h4>
            <p class="text-blue-700 text-sm">商品の準備ができましたら、カウンターにてお支払いをお願いいたします。</p>
          </div>
        </div>
      </div>

      <!-- 支払ボタン -->
      <div class="flex flex-col gap-4">
        <button
          v-if="payType != 1"
          @click="processPayment"
          :disabled="isProcessing"
          :class="[
            'w-full px-8 py-4 text-lg rounded-xl font-semibold transition-all duration-200 transform',
            isProcessing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-red-600 text-white hover:bg-red-700 hover:scale-105 shadow-lg hover:shadow-xl',
          ]"
        >
          <span v-if="isProcessing" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            処理中...
          </span>
          <span v-else>
            <svg class="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
              ></path>
            </svg>
            {{ paymentButtonText }}
          </span>
        </button>

        <button
          v-if="payType == 1"
          @click="confirmOrder"
          :disabled="isProcessing"
          :class="[
            'w-full px-8 py-4 text-lg rounded-xl font-semibold transition-all duration-200 transform',
            isProcessing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700 hover:scale-105 shadow-lg hover:shadow-xl',
          ]"
        >
          <span v-if="isProcessing" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            処理中...
          </span>
          <span v-else>
            <svg class="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            ご注文確定
          </span>
        </button>

        <button
          @click="goBack"
          class="w-full px-8 py-4 text-lg border-2 border-gray-400 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-all duration-200"
        >
          戻る
        </button>
      </div>

      <!-- 注意事項 -->
      <div class="mt-6 text-center">
        <p class="text-sm text-gray-500">※ こちらはデモ環境のため、実際の決済は行われません</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from '../api/http.js'
import showToast from '../components/showToast'

const router = useRouter()
const route = useRoute()

// リアクティブデータ
const orderNumber = ref('')
const payType = ref('')
const paymentAmount = ref(0)
const orderTime = ref('')
const isProcessing = ref(false)

// 支払方法マップ
const paymentMethods = {
  1: { name: 'カウンターで支払い', icon: '💰' },
  2: { name: 'クレジットカード', icon: '💳' },
  3: { name: '電子マネー', icon: '📱' },
}

// 計算プロパティ
const paymentMethodName = computed(() => {
  return paymentMethods[payType.value]?.name || 'その他'
})

const paymentIcon = computed(() => {
  return paymentMethods[payType.value]?.icon || '💰'
})

const paymentButtonText = computed(() => {
  if (payType.value === '2') {
    return `¥${paymentAmount.value} を支払う`
  } else if (payType.value === '3') {
    return `¥${paymentAmount.value} を支払う`
  }
  return 'お支払い'
})

const formattedOrderTime = computed(() => {
  if (!orderTime.value) return ''
  const date = new Date(orderTime.value)
  return date.toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
})

// ライフサイクル
onMounted(() => {
  // URLパラメータから情報を取得
  orderNumber.value = route.query.number || ''
  payType.value = route.query.payType || '1'
  paymentAmount.value = parseInt(route.query.amount) || 0
  orderTime.value = route.query.orderTime || ''

  // パラメータが不足している場合はホームページにリダイレクト
  if (!orderNumber.value) {
    showToast('注文情報が見つかりません', 'error')
    router.push('/')
  }
})

// メソッド
// 支払処理
const processPayment = async () => {
  try {
    isProcessing.value = true

    // 支払APIを呼び出し（デモのため固定時間待機）
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // デモ環境では常に成功
    showToast('お支払いが完了しました！', 'success')

    // 成功ページまたはホームページにリダイレクト
    router.push('/')
  } catch (error) {
    console.error('支払エラー:', error)
    showToast('お支払いに失敗しました。もう一度お試しください', 'error')
  } finally {
    isProcessing.value = false
  }
}

// 注文確定（カウンター支払いの場合）
const confirmOrder = async () => {
  try {
    isProcessing.value = true

    // 注文確定APIを呼び出し
    await new Promise((resolve) => setTimeout(resolve, 1000))

    showToast('ご注文が確定しました！カウンターでお支払いください', 'success')

    // ホームページにリダイレクト
    router.push('/')
  } catch (error) {
    console.error('注文確定エラー:', error)
    showToast('注文確定に失敗しました。もう一度お試しください', 'error')
  } finally {
    isProcessing.value = false
  }
}

// 戻る
const goBack = () => {
  router.go(-1)
}
</script>

<style scoped>
/* カスタムスタイル */
.shadow-xl {
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
</style>
