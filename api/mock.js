import Mock from 'mockjs'
import pageApi from './mockData/pageApi'

// 设置全局超时，避免 WebSocket 连接问题
Mock.setup({
    timeout: '200-500',
    // 禁用 WebSocket，使用 XHR 模拟
    transport: 'xhr'
})

Mock.mock(/api\/user\/getBanner/,'get',pageApi.getBanner())
