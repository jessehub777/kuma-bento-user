<template>
  <div>
    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px">
      <el-button type="primary" @click="toHome">＜ HPに戻る</el-button>
      <el-button type="primary" @click="toOrder">全部確認する ＞</el-button>
    </div>

    <div
      v-for="(item, index) in dishList"
      :key="item.id"
      class="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 ..."
    >
      <img class="mx-auto block h-24 w-24 sm:mx-0 sm:shrink-0" :src="item.image" alt="" />
      <div class="space-y-2 text-center sm:text-left">
        <div class="space-y-0.5">
          <p class="text-lg font-semibold text-black">{{ item.name }}</p>
          <p class="font-medium text-gray-500">{{ item.description }}</p>
        </div>
        <button
          class="border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 ..."
        >
          ¥ {{ item.price }} <span class="text-xs">( ✖️ {{ item.count }}個)</span>
        </button>
      </div>
    </div>

    <!-- <div v-for="(item, index) in dishList" :key="item.id">
      <el-card style="max-width: 480px; margin-top: 20px; margin-bottom: 20px" shadow="hover">
        <template #header> </template>
        <p style="font-size: 30px"></p>
        <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 10px">
          <img style="width: 240px" :src="item.image" alt="" srcset="" />
        </div>
        <el-text class="mx-1" size="small"></el-text>
      </el-card>
    </div> -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const router = useRouter()
const dishList = ref([])

onMounted(() => {
  dishList.value = JSON.parse(localStorage.getItem('cartList')) || []
  console.log('Cart mounted, dishList:', dishList.value)
})

function toHome() {
  router.push('/')
}
function toOrder() {
  router.push('/order')
}
</script>
