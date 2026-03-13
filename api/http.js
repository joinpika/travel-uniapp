// 请求前缀
import pageApi from './mockData/pageApi.js'
let baseUrl = ''

// 通过环境判断
// 开发环境
if (process.env.NODE_ENV === 'development') {
	// baseUrl = 'http://localhost:5173/api'
	baseUrl = 'https://m1.apifoxmock.com/m1/4728220-0-default/api'
} else {
	baseUrl = 'https://m1.apifoxmock.com/m1/4728220-0-default/api'
}
export default function request(url, data = {}, method = "GET") {
	// 对外支持链式调用
	return new Promise((resolve, reject) => {
		// === 原生 Mock 拦截 ===
		const mockMap = {
			'/user/getBanner': 'getBanner',
			'/user/getHomeList': 'getHomeList'
		}
		if (mockMap[url] && typeof pageApi[mockMap[url]] === 'function') {
			console.log('Mock 拦截:', url)
			const mockRes = pageApi[mockMap[url]]()
			if (mockRes.code === 1) {
				return resolve(mockRes.data)
			} else {
				uni.showToast({ title: mockRes.msg || 'Mock 请求失败', icon: 'none' })
				return reject(mockRes.msg)
			}
		}

		uni.request({
			url: baseUrl + url,
			data,
			method,
			header: {
				'token': uni.getStorageSync('token') || ''
			},
			success: res => {
				// http状态码
				if (res.statusCode === 200) {
					if (res.data.code === 1) {
						resolve(res.data.data)
					} else if (res.data.code === 0) {
						uni.showToast({
							title: res.data.msg,
							icon: 'none'
						})
						reject(res.data.msg)
					}
				}
			},
			fail: () => {
				uni.showToast({
					title: '服务器请求异常',
					icon: 'none'
				})
			}
		})
	})
}