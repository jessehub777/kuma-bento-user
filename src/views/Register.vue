<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl bordery-100 overflow-hidden">
      <!-- Header -->
      <div class="bg-red-600 text-white p-6 text-center">
        <h1 class="text-2xl font-bold mb-2">🍱 熊弁当</h1>
        <p class="text-red-100">新規会員登録</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="onRegister" class="p-6 space-y-6">
        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2"> メールアドレス </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:ring-offset-0 focus:outline-none transition-colors duration-200"
            placeholder="example@email.com"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2"> パスワード </label>
          <input
            id="password"
            v-model="form.passwd"
            type="password"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:ring-offset-0 focus:outline-none transition-colors duration-200"
            placeholder="8文字以上"
          />
          <p v-if="errors.passwd" class="mt-1 text-sm text-red-600">{{ errors.passwd }}</p>
        </div>

        <!-- Confirm Password -->
        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2"> パスワード確認 </label>
          <input
            id="confirmPassword"
            v-model="form.confirmPasswd"
            type="password"
            required
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 focus:ring-offset-0 focus:outline-none transition-colors duration-200"
            placeholder="パスワードを再入力"
          />
          <p v-if="errors.confirmPasswd" class="mt-1 text-sm text-red-600">{{ errors.confirmPasswd }}</p>
        </div>

        <!-- Register Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 transform hover:scale-[1.02] disabled:transform-none"
        >
          <span v-if="isLoading" class="flex items-center justify-center">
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
            登録中...
          </span>
          <span v-else>会員登録</span>
        </button>

        <!-- Login Link -->
        <div class="text-center pt-4 border-t border-gray-200">
          <p class="text-gray-600">
            すでにアカウントをお持ちですか？
            <button
              type="button"
              @click="router.push('/login')"
              class="text-red-600 hover:text-red-600 font-medium hover:underline transition-colors duration-200"
            >
              ログイン
            </button>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import http from '../api/http'
import { useRouter } from 'vue-router'
import showToast from '../components/showToast'

const router = useRouter()
const isLoading = ref(false)
const form = ref({
  email: '',
  passwd: '',
  confirmPasswd: '',
})
const errors = ref({})

// 验证函数
const validateForm = () => {
  errors.value = {}
  let isValid = true

  // 验证邮箱
  if (!form.value.email) {
    errors.value.email = 'メールアドレスを入力してください'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = '正しいメールアドレスを入力してください'
    isValid = false
  }

  // 验证密码
  if (!form.value.passwd) {
    errors.value.passwd = 'パスワードを入力してください'
    isValid = false
  } else if (form.value.passwd.length < 8) {
    errors.value.passwd = 'パスワードは8文字以上で入力してください'
    isValid = false
  }

  // 验证确认密码
  if (!form.value.confirmPasswd) {
    errors.value.confirmPasswd = 'パスワード確認を入力してください'
    isValid = false
  } else if (form.value.passwd !== form.value.confirmPasswd) {
    errors.value.confirmPasswd = 'パスワードが一致しません'
    isValid = false
  }

  return isValid
}

const onRegister = async () => {
  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    const res = await http.post('/register', {
      email: form.value.email,
      passwd: form.value.passwd,
    })
    showToast(res.data?.message || '登録が完了しました', 'success')
    router.push('/login')
  } catch (e) {
    showToast(e.response?.data?.message || '登録に失敗しました', 'error')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.register-form {
  max-width: 400px;
  margin: 60px auto;
  padding: 32px 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
</style>
