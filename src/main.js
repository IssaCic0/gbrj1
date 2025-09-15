import Vue from 'vue'
import App from './App.vue'
import router from './router'

//导入axios
import axios from 'axios'


//导入top.vue组件
import MyTop from "./components/top"

//注册组件
Vue.component("my-top", MyTop)

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
