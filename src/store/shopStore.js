import { defineStore } from 'pinia'
import axios from '../api/http'

export const useShopStore = defineStore('shop', {
  state: () => ({
    status: 0, // 店铺状态：0-未营业，1-营业中，
  }),
  actions: {
    async getStatus() {
      try {
        const res = await axios.get('/shop/status')
        this.status = Number(res.data)
      } catch (error) {
        console.error('获取店铺状态失败', error)
      }
    },
  },
})
