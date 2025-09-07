<template>
  <div
    class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Logo和标题 -->
      <div class="text-center">
        <h1 class="text-4xl font-bold text-red-600 mb-2">🍱 熊弁当</h1>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">サインイン</h2>
        <p class="text-gray-600">アカウントにログインしてください</p>
      </div>

      <!-- 登录表单 -->
      <div class="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <form @submit.prevent="onLogin" class="space-y-6">
          <!-- 邮箱输入 -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2"> メールアドレス </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                  ></path>
                </svg>
              </div>
              <input
                id="email"
                name="email"
                type="email"
                v-model="form.email"
                required
                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:ring-offset-0 focus:outline-none focus:border-transparent transition-all duration-200"
                placeholder="メールアドレスを入力してください"
              />
            </div>
            <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
          </div>

          <!-- 密码输入 -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2"> パスワード </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  ></path>
                </svg>
              </div>
              <input
                id="password"
                name="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="form.passwd"
                required
                class="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:ring-offset-0 focus:outline-none focus:border-transparent transition-all duration-200"
                placeholder="パスワードを入力してください"
              />
              <button type="button" @click="togglePassword" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg
                  v-if="showPassword"
                  class="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                  ></path>
                </svg>
                <svg v-else class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  ></path>
                </svg>
              </button>
            </div>
            <p v-if="errors.passwd" class="mt-1 text-sm text-red-600">{{ errors.passwd }}</p>
          </div>

          <!-- 登录按钮 -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:ring-offset-0 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span v-if="loading" class="flex items-center">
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
              ログイン中...
            </span>
            <span v-else>サインイン</span>
          </button>
        </form>

        <!-- 分割线 -->
        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">または</span>
            </div>
          </div>
        </div>

        <!-- 注册链接 -->
        <div class="mt-6 text-center">
          <p class="text-sm text-gray-600">
            アカウントをお持ちでないですか？
            <button
              @click="goToRegister"
              class="font-medium text-red-600 hover:text-red-500 transition-colors duration-200"
            >
              新規登録
            </button>
          </p>
        </div>

        <!-- 快速登录（演示用） -->
        <div class="mt-4 p-4 bg-gray-50 rounded-lg">
          <p class="text-xs text-gray-500 mb-2">デモ用クイックログイン:</p>
          <button @click="quickLogin" class="text-xs text-blue-600 hover:text-blue-500 underline">
            デモアカウントでログイン
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from '../api/http'
import { useRouter } from 'vue-router'
import showToast from '../components/showToast'

const router = useRouter()

const form = ref({
  email: '',
  passwd: '',
})

const errors = ref({})
const loading = ref(false)
const showPassword = ref(false)

// 表单验证
const validateForm = () => {
  errors.value = {}

  if (!form.value.email) {
    errors.value.email = 'メールアドレスを入力してください'
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = '正しいメールアドレスを入力してください'
  }

  if (!form.value.passwd) {
    errors.value.passwd = 'パスワードを入力してください'
  } else if (form.value.passwd.length < 6) {
    errors.value.passwd = 'パスワードは6文字以上にしてください'
  }

  return Object.keys(errors.value).length === 0
}

// 登录处理
const onLogin = async () => {
  if (!validateForm()) return

  try {
    loading.value = true

    const res = await axios.post('/login', form.value)

    localStorage.setItem('token', JSON.stringify(res.data.token || ''))
    delete res.data.token
    localStorage.setItem('userInfo', JSON.stringify(res.data || {}))

    showToast('ログインに成功しました！', 'success')
    router.push('/')
  } catch (error) {
    console.error('登录失败:', error)
    showToast('ログインに失敗しました。メールアドレスとパスワードを確認してください。', 'error')
  } finally {
    loading.value = false
  }
}

// 切换密码显示
const togglePassword = () => {
  showPassword.value = !showPassword.value
}

// 跳转到注册页面
const goToRegister = () => {
  router.push('/register')
}

// 快速登录（演示用）
const quickLogin = () => {
  form.value = {
    email: 'shintokyo2024@gmail.com',
    passwd: '123456',
  }
}
</script>

<style scoped>
/* 自定义样式 */
.login-form {
  backdrop-filter: blur(10px);
}
</style>
