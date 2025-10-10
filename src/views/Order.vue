<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 页面标题 -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">注文確認</h1>
        <p class="text-gray-600">ご注文内容をご確認ください</p>
      </div>

      <!-- 就餐方式选择 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            ></path>
          </svg>
          ご利用方法を選択してください
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <label
            v-for="option in orderTypeOptions"
            :key="option.value"
            :class="[
              'flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200',
              orderType === option.value
                ? 'border-red-500 bg-red-50 text-red-600'
                : 'border-gray-200 hover:border-gray-300',
            ]"
          >
            <input type="radio" :value="option.value" v-model="orderType" @change="onOrderTypeChange" class="sr-only" />
            <div class="flex items-center space-x-3">
              <span class="text-2xl">{{ option.icon }}</span>
              <div>
                <div class="font-medium">{{ option.label }}</div>
                <div class="text-sm text-gray-500">{{ option.description }}</div>
              </div>
            </div>
          </label>
        </div>

        <!-- 堂食输入桌号（左右布局美化） -->
        <div v-if="orderType === 1" class="mt-4 p-4 bg-gray-50 rounded-lg">
          <div class="flex justify-between items-center">
            <span class="text-gray-700 text-base mr-4 whitespace-nowrap">ご利用のテーブル番号：</span>
            <div>
              <input
                v-model="tableNumber"
                type="number"
                min="1"
                max="99"
                placeholder="例：12"
                class="w-24 px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-red-500 focus:border-transparent focus:ring-offset-0 focus:outline-none text-center text-lg font-semibold mr-4"
              />
            </div>
          </div>
        </div>
        <!-- 餐具数量 -->
        <div v-if="orderType === 2 || orderType === 3" class="mt-4 p-4 bg-gray-50 rounded-lg">
          <div class="flex justify-between items-center">
            <span class="text-gray-700 text-base mr-4 whitespace-nowrap">食器数量：</span>
            <div>
              <input
                v-model="tablewareNumber"
                type="number"
                min="1"
                max="99"
                placeholder="例：12"
                class="w-24 px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-red-500 focus:border-transparent focus:ring-offset-0 focus:outline-none text-center text-lg font-semibold mr-4"
              />
            </div>
          </div>
        </div>
        <!-- 配送选择地址 -->
        <div v-if="orderType === 3" class="mt-4 p-4 bg-gray-50 rounded-lg">
          <label class="block text-sm font-medium text-gray-700 mb-2">配達先の住所</label>
          <select
            v-model="selectedAddress"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-red-500 focus:border-transparent focus:ring-offset-0 focus:outline-none transition-all duration-200"
          >
            <option value="">配達先の住所を確認</option>
            <option v-for="(addr, index) in addressList" :key="index" :value="addr">
              {{ `${addr.provinceName}${addr.cityName}${addr.districtName} ${addr.detail}` }}
            </option>
          </select>
          <div v-if="addressList.length === 0" class="mt-2 text-sm text-yellow-600 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 15.5c-.77.833.192 2.5 1.732 2.5z"
              ></path>
            </svg>
            配送住所がありません。ログインして住所を追加してください。
            <div class="ml-2">
              <router-link to="/login" class="text-red-600 hover:underline">ログイン</router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- 订单商品列表 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            ></path>
          </svg>
          注文商品
        </h3>

        <div class="space-y-4">
          <div
            v-for="item in cartList"
            :key="item.id"
            class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div class="flex items-center space-x-4">
              <img :src="item.image" :alt="item.name" class="w-16 h-16 object-cover rounded-lg" />
              <div>
                <h4 class="font-medium text-gray-800">{{ item.name }}</h4>
                <div v-if="item.selectedFlavors" class="text-sm text-gray-500 mt-1">
                  <span v-for="(value, key) in item.selectedFlavors" :key="key" class="mr-2">
                    {{ key }}: {{ value }}
                  </span>
                </div>
                <div class="text-sm text-gray-600 mt-1">単価: ¥{{ item.price }}</div>
              </div>
            </div>
            <div class="text-right">
              <div class="text-lg font-semibold text-gray-800">¥{{ item.price * item.number }}</div>
              <!-- 数量控制 -->
              <div class="flex items-center justify-end space-x-2 mt-2">
                <button
                  @click="decreaseQuantity(item)"
                  class="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors duration-200"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                  </svg>
                </button>
                <span class="w-8 text-center text-gray-700 font-medium">{{ item.number }}</span>
                <button
                  @click="increaseQuantity(item)"
                  class="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors duration-200"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-200 mt-6 pt-4">
          <div class="flex justify-between items-center text-xl font-bold text-gray-800">
            <span>合計金額:</span>
            <span class="text-red-600">¥{{ totalAmount }}</span>
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div v-if="orderType !== 1" class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
            ></path>
          </svg>
          支払い方法 <path class="text-yellow-600"> (デモ用のみで、支払成功をシミュレーションします)</path>
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <label
            v-for="option in filteredPaymentMethods"
            :key="option.value"
            :class="[
              'flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200',
              payType === option.value
                ? 'border-red-500 bg-red-50 text-red-600'
                : 'border-gray-200 hover:border-gray-300',
            ]"
          >
            <input type="radio" :value="option.value" v-model="payType" @change="onPayTypeChange" class="sr-only" />
            <div class="flex items-center space-x-3">
              <span class="text-2xl">{{ option.icon }}</span>
              <div>
                <div class="font-medium">{{ option.label }}</div>
                <div class="text-sm text-gray-500">{{ option.description }}</div>
              </div>
            </div>
          </label>
        </div>
      </div>

      <!-- 订单备注 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            ></path>
          </svg>
          注文備考（任意）
        </h3>
        <textarea
          v-model="orderRemark"
          placeholder="特別なご要望があればこちらにご記入ください..."
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent focus:ring-offset-0 focus:outline-none transition-all duration-200 resize-none h-24"
          maxlength="200"
        ></textarea>
        <div class="text-right text-sm text-gray-500 mt-2">{{ orderRemark.length }}/200</div>
      </div>

      <!-- 操作按钮 -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          @click="goBack"
          class="px-8 py-4 text-lg border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105"
        >
          戻る
        </button>
        <button
          @click="submitOrder"
          :disabled="!canSubmit"
          :class="[
            'px-8 py-4 text-lg rounded-lg font-medium transition-all duration-200 transform',
            canSubmit
              ? 'bg-red-600 text-white hover:bg-red-700 hover:scale-105 shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed hover:scale-100',
          ]"
        >
          <span v-if="submitting" class="flex items-center justify-center">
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
          <span v-else> 注文確定（¥{{ totalAmount }}） </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 根据orderType过滤支付方式
const filteredPaymentMethods = computed(() => {
  return paymentMethodList.value.filter((option) => option.filter.includes(String(orderType.value)))
})
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from '../api/http.js'
import showToast from '../components/showToast'

const router = useRouter()
const route = useRoute()

// 订单类型选项
const orderTypeOptions = [
  { value: 1, label: '店内でお食事', description: 'テーブルにスタッフがお届け', icon: '🍽️' },
  { value: 2, label: 'お持ち帰り', description: 'カウンター受け取り', icon: '🥡' },
  { value: 3, label: 'デリバリー', description: '自宅までお届け', icon: '🚴' },
]

// 订单类型：1-堂食，2-打包，3-配送
const orderType = ref(1)
// 支付方式：1-前台，2-信用卡，3-电子货币
const payType = ref(1)
const tableNumber = ref(route.query.tableNumber || '')
const tablewareNumber = ref(1)
const selectedAddress = ref(null)
const orderRemark = ref('')
const submitting = ref(false)

// 购物车数据
const cartList = ref([])
const addressList = ref([])

// 支付方式列表
const paymentMethodList = ref([
  { value: 1, label: 'カウンターで支払い', description: '店舗でのお支払い', icon: '💰', filter: '12' },
  { value: 2, label: 'クレジットカード', description: 'カードでのお支払い', icon: '💳', filter: '23' },
  { value: 3, label: '電子マネー', description: '電子マネーでのお支払い', icon: '📱', filter: '23' },
])

// 计算总金额
const totalAmount = computed(() => {
  return cartList.value.reduce((total, item) => total + item.price * item.number, 0)
})

// 检查是否可以提交订单
const canSubmit = computed(() => {
  if (cartList.value.length === 0) return false
  if (orderType.value === 1 && !tableNumber.value) return false
  if (orderType.value === 3 && !selectedAddress.value) return false
  return true
})

onMounted(() => {
  loadCartData()
  loadUserAddresses()
})

// 加载购物车数据
const loadCartData = () => {
  const cartData = localStorage.getItem('cartList')
  if (cartData) {
    cartList.value = JSON.parse(cartData)
  }

  if (cartList.value.length === 0) {
    showToast('カートが空です。商品を追加してください', 'warning')
    router.push('/')
  }
}

// 加载用户地址数据
const loadUserAddresses = () => {
  const userInfo = localStorage.getItem('userInfo')
  if (userInfo) {
    const user = JSON.parse(userInfo)
    if (user.addressBookList && user.addressBookList.length > 0) {
      addressList.value = user.addressBookList
    }
  }
}

// 订单类型变化处理
const onOrderTypeChange = () => {
  if (orderType.value === 1) {
    // 堂食
    payType.value = 1 // 默认前台支付
  } else if (orderType.value === 2) {
    // 打包
    payType.value = 1 // 默认前台支付
  } else if (orderType.value === 3) {
    // 配送
    payType.value = 2 // 默认信用卡支付
    if (addressList.value.length === 0) {
      showToast('配送地址がありません。ログインして地址を追加してください', 'warning')
    }
  }
}
// 支付类型变化处理
// const onPayTypeChange = () => {
//   if (payType.value === 1) {
//     // 现金支付
//   } else if (payType.value === 2) {
//     // 信用卡支付
//   } else if (payType.value === 3) {
//     // 电子货币
//   }
// }

// 增加商品数量
const increaseQuantity = (item) => {
  item.number++
  updateCartToStorage()
}

// 减少商品数量
const decreaseQuantity = (item) => {
  if (item.number > 1) {
    item.number--
    updateCartToStorage()
  } else {
    // 当数量为1时减少，弹出确认删除对话框
    confirmRemoveItem(item)
  }
}

// 确认删除商品
const confirmRemoveItem = (item) => {
  const confirmed = confirm(`${item.name}をカートから削除しますか？`)
  if (confirmed) {
    const index = cartList.value.findIndex(
      (cartItem) =>
        cartItem.id === item.id && JSON.stringify(cartItem.selectedFlavors) === JSON.stringify(item.selectedFlavors)
    )
    if (index > -1) {
      cartList.value.splice(index, 1)
      updateCartToStorage()
      showToast('商品がカートから削除されました', 'success')

      // 如果购物车为空，跳转到首页
      if (cartList.value.length === 0) {
        showToast('カートが空になりました。商品を追加してください', 'warning')
        router.push('/')
      }
    }
  }
}

// 更新购物车数据到本地存储
const updateCartToStorage = () => {
  localStorage.setItem('cartList', JSON.stringify(cartList.value))
}

// 提交订单
const submitOrder = async () => {
  try {
    submitting.value = true

    // 构建订单数据
    const orderData = {
      orderType: orderType.value,
      payType: payType.value,
      remark: orderRemark.value,
      orderDetails: cartList.value.map((item) => {
        return {
          dishId: item.dishId,
          setmealId: item.setmealId,
          name: item.name,
          number: item.number,
          image: item.image,
        }
      }),
    }

    if (orderType.value === 1) {
      orderData.tableNumber = tableNumber.value
    } else if (orderType.value === 2) {
      orderData.tablewareNumber = tablewareNumber.value
    } else if (orderType.value === 3) {
      orderData.addressBookId = selectedAddress.value.id
      orderData.tablewareNumber = tablewareNumber.value
    }

    console.log('提交订单数据:', orderData)

    // 这里调用后端接口提交订单
    const response = await axios.post('/order/submit', orderData)

    // // 清空购物车
    // localStorage.removeItem('cartList')

    // 跳转到支付页面
    router.push(
      `/payment?number=${response.data.number}&payType=${payType.value}&amount=${response.data.amount}&orderTime=${response.data.orderTime}`
    )
  } catch (error) {
    console.error('提交订单失败:', error)
    showToast('注文の送信に失敗しました。もう一度お試しください', 'error')
  } finally {
    submitting.value = false
  }
}

// 返回上一页
const goBack = () => {
  router.go(-1)
}
</script>

<style scoped>
/* 隐藏默认的radio按钮样式 */
input[type='radio']:checked + div {
  color: #dc2626; /* red-600 */
}
</style>
