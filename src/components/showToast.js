// Toast 提示函数
const showToast = (message, type = 'info') => {
  const toast = document.createElement('div')
  toast.className = `fixed top-1/2 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg text-white font-medium ${
    type === 'success'
      ? 'bg-green-500'
      : type === 'error'
        ? 'bg-red-500'
        : type === 'warning'
          ? 'bg-yellow-500'
          : 'bg-blue-500'
  }`
  toast.textContent = message
  document.body.appendChild(toast)

  // 显示动画
  setTimeout(() => {
    toast.classList.remove('translate-y-full')
  }, 0)

  // 隐藏动画
  setTimeout(() => {
    toast.classList.add('translate-y-full')
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 0)
  }, 1500)
}
export default showToast
