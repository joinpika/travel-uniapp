import request from './http.js'

// 首页banner
export const getBanner=()=>{
	return request(
		'/user/getBanner',
	)
}

// 瀑布流首页列表
export const getHomeList=()=>{
	return request(
		'/user/getHomeList',
	)
}

// 登录
export const login=(code)=>{
	return request(
		'/login',{code},'POST'
	)
}

// 获取用户信息
export const getUserInfo=()=>{
	return request(
		'/getUserInfo'
	)
}


// 获取游玩项
export const detailProject=()=>{
	return request(
		'/detail/project'
	)
}

// 项目详情
export const projectInfo=(data)=>{
	return request(
		'/project/info',data
	)
}

// 喜欢
export const likeList=()=>{
	return request(
		'/like/list'
	)
}