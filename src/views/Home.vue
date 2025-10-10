<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
    <!-- ナビゲーションバー -->
    <nav class="bg-white shadow-lg border-b-4 border-red-600">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- ロゴと店舗ステータス -->
          <div class="flex items-center space-x-4">
            <div class="text-2xl font-bold text-red-600">🍱 熊弁当</div>
            <div v-if="shopStore.status === 1" class="tag-japanese tag-warning flex items-center space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span class="font-medium">営業中</span>
            </div>
            <div v-else class="tag-japanese tag-info flex items-center space-x-2">
              <div class="w-2 h-2 bg-gray-500 rounded-full"></div>
              <span>営業時間外</span>
            </div>
          </div>
          <!-- カートとログインボタン -->
          <div class="flex items-center space-x-4">
            <!-- カートボタン -->
            <button
              @click="toConfirm"
              class="relative bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <span class="flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 5h11.5M7 13v8a2 2 0 002 2h6a2 2 0 002-2v-8"
                  ></path>
                </svg>
                <span>レジに進む</span>
                <span>{{ table }}</span>

                <span
                  v-if="cartTotalCount > 0"
                  class="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs font-bold px-2 py-1 rounded-full min-w-[1.5rem] text-center"
                >
                  {{ cartTotalCount }}
                </span>
              </span>
            </button>

            <!-- ログインボタン -->
            <button
              @click="handleAuth"
              class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              {{ isLogin ? userInfo.name : 'サインイン' }}
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- メインコンテンツエリア -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- カテゴリーセレクター -->
      <div class="mb-8">
        <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              ></path>
            </svg>
            カテゴリー選択
          </h3>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <button
              v-for="category in categoryList"
              :key="category.id"
              @click="categoryId = category.id"
              :class="[
                'p-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105',
                categoryId === category.id
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700',
              ]"
            >
              {{ category.name }}
            </button>
          </div>
        </div>
      </div>

      <!-- 商品リスト -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(item, index) in dishList"
          :key="item.id"
          class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl"
        >
          <!-- 商品画像 -->
          <div class="relative">
            <img :src="item.image" :alt="item.name" class="w-full h-48 object-cover" />
            <div class="absolute top-4 right-4">
              <span class="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium"> ¥{{ item.price }} </span>
            </div>
          </div>

          <!-- 商品情報 -->
          <div class="p-6">
            <div class="flex justify-between items-start mb-3">
              <h3 class="text-lg font-semibold text-gray-800 line-clamp-2">{{ item.name }}</h3>
              <button
                @click="addToCart(item)"
                class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-md ml-3 flex-shrink-0"
              >
                注文
              </button>
            </div>

            <p class="text-gray-600 text-sm line-clamp-3 mb-4">{{ item.description }}</p>

            <!-- セット詳細 -->
            <div v-if="currentCategory.type === 2" class="mt-4">
              <button
                @click="toggleSetmealDetails(index)"
                :class="[
                  'w-full text-left p-3 rounded-lg border transition-all duration-200',
                  expandedSets.has(index) ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-gray-300',
                ]"
              >
                <div class="flex justify-between items-center">
                  <span class="font-medium text-gray-700">セットの詳細</span>
                  <svg
                    :class="[
                      'w-5 h-5 text-gray-500 transition-transform duration-200',
                      expandedSets.has(index) ? 'rotate-180' : '',
                    ]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </button>

              <div v-if="expandedSets.has(index)" class="mt-3 bg-gray-50 rounded-lg p-4">
                <div v-if="item.setmealDishes && item.setmealDishes.length > 0" class="space-y-2">
                  <div
                    v-for="dish in item.setmealDishes"
                    :key="dish.id"
                    class="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0"
                  >
                    <span class="text-sm text-gray-700">{{ dish.name }}</span>
                    <div class="text-right">
                      <div class="text-sm text-gray-500">✖️{{ dish.copies }}</div>
                      <div class="text-sm font-medium text-gray-800">¥{{ dish.price }}</div>
                    </div>
                  </div>
                </div>
                <div v-else class="text-sm text-gray-500 text-center py-2">読み込み中...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 空の状態 -->
      <div v-if="dishList.length === 0" class="text-center py-12">
        <svg class="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          ></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-500 mb-2">商品がありません</h3>
        <p class="text-gray-400">他のカテゴリーをお試しください</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useShopStore } from '../store/shopStore'
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from '../api/http.js'
import showToast from '../components/showToast.js'

const router = useRouter()
const route = useRoute()
const shopStore = useShopStore()

const tableNumber = ref(route.query.tableNumber || '')
const categoryList = ref([])
const categoryId = ref()
const currentCategory = ref({})
const dishList = ref([])
const cartList = ref(localStorage.getItem('cartList') ? JSON.parse(localStorage.getItem('cartList')) : [])
const expandedSets = ref(new Set()) // セット詳細の展開状態を管理

const cartTotalCount = computed(() => {
  return cartList.value.reduce((total, item) => total + item.number, 0)
})

const userInfo = ref(localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : {})

const isLogin = computed(() => !!localStorage.getItem('userInfo'))
const table = ref(route.query.table || '')

onMounted(() => {
  console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL)
  shopStore.getStatus() // 店舗の営業状態を取得
  getCategoryList()
})

// カテゴリー切り替えを監視
watch(categoryId, (newVal) => {
  console.log('選択したカテゴリーID:', newVal)
  const item = categoryList.value.find((item) => item.id === newVal)
  currentCategory.value = item
  expandedSets.value.clear() // 展開状態をクリア

  if (item.type === 1) {
    getDishList1(newVal)
  } else {
    getDishList2(newVal)
  }
})

// セット詳細の展開状態を切り替え
const toggleSetmealDetails = (index) => {
  if (expandedSets.value.has(index)) {
    expandedSets.value.delete(index)
  } else {
    expandedSets.value.add(index)
    // まだセット詳細を読み込んでいない場合は読み込む
    if (!dishList.value[index].setmealDishes) {
      getSetDishList(dishList.value[index].id, index)
    }
  }
}

const addToCart = (itemOriginal) => {
  // 商品に初期数量を追加
  let item = { ...itemOriginal } // オブジェクトの参照を避けるためにコピー
  if (item.type === 1) {
    item.dishId = item.id
  } else if (item.type === 2) {
    item.setmealId = item.id
  }
  const cartItem = {
    ...item,
    number: 1,
  }

  // カート内に同じIDの商品が既に存在するかチェック
  const existingItemIndex = cartList.value.findIndex(
    (cartItem) => cartItem.id === item.id && cartItem.type === item.type
  )

  if (existingItemIndex !== -1) {
    // 存在する場合は数量+1
    cartList.value[existingItemIndex].number += 1
  } else {
    // 存在しない場合は新しい商品を追加
    cartList.value.push(cartItem)
  }

  console.log('現在のカート:', cartList.value)
  localStorage.setItem('cartList', JSON.stringify(cartList.value))

  // 成功メッセージを表示
  showToast('商品を追加しました！', 'success')
}

const getSetDishList = async (id, index) => {
  try {
    const res = await axios.get('/setmeal/dish/list', {
      params: {
        setmealId: id,
      },
    })
    dishList.value[index]['setmealDishes'] = res.data
  } catch (error) {
    console.error('セット詳細の読み込みに失敗しました:', error)
    showToast('套餐詳細の読み込みに失敗しました', 'error')
  }
}

// 料理のリストAPI
const getDishList1 = async (categoryId) => {
  try {
    const res = await axios.get('/dish/list', {
      params: {
        categoryId,
      },
    })
    res.data.forEach((item) => {
      item.type = 1
      item.number = 0
    })
    dishList.value = res.data
  } catch (error) {
    console.error('料理の読み込みに失敗しました:', error)
    showToast('メニューの読み込みに失敗しました', 'error')
  }
}

// セットのリストAPI
const getDishList2 = async (categoryId) => {
  try {
    const res = await axios.get('/setmeal/list', {
      params: {
        categoryId,
      },
    })
    res.data.forEach((item) => {
      item.type = 2
      item.number = 0
    })
    dishList.value = res.data
  } catch (error) {
    console.error('セットの読み込みに失敗しました:', error)
    showToast('セットメニューの読み込みに失敗しました', 'error')
  }
}

const getCategoryList = async () => {
  try {
    const res = await axios.get('/category/list')
    categoryList.value = res.data
    categoryId.value = res.data[0].id
  } catch (error) {
    console.error('カテゴリーの読み込みに失敗しました:', error)
    showToast('カテゴリーの読み込みに失敗しました', 'error')
  }
}

const toConfirm = () => {
  if (cartList.value.length === 0) {
    showToast('カートが空です。商品を追加してください', 'warning')
    return
  }
  router.push('/order?tableNumber=' + tableNumber.value)
}

const handleAuth = () => {
  if (isLogin.value) {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    showToast('ログアウトしました', 'success')
    router.push('/login')
  } else {
    router.push('/login')
  }
}
</script>

<style scoped>
/* 行数制限のスタイル */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
