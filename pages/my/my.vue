<template>
	<view class="content">
		<view class="topBox">
		  <view class="setbox">
		  	<view class="set-left">
		  		<uni-icons type="calendar" size="30" color="#fff"></uni-icons>
				<view class="txt">
					签到
				</view>
		  	</view>
			<view class="set-right">
				<uni-icons type="gear-filled" size="30" color="#fff"></uni-icons>
				<uni-icons type="chat-filled" size="30" color="#fff"></uni-icons>
			</view>
		  </view>
		  <view class="users" @click="setFun">
			  <view class="u-top">
				  <template v-if="!userInfo.nickName">
					  <image src="../../static/tt.jpg" mode="aspectFill"></image>
					  <view class='tit'>注册/登录</view>
				  </template>
				  <template v-else>
				  					  <image :src="userInfo.avatarUrl" mode="aspectFill"></image>
				  					  <view class='tit'>{{userInfo.nickName}}</view>
				  </template>
			  </view>
			  <view class="u-bottom">
			  	  <view class="u-item">
			  	  	<view class="num">12</view>
			  	  	<view class="u-tit">点赞</view>
			  	  </view>
				  <view class="u-item">
				  	<view class="num">12</view>
				  	<view class="u-tit">点赞</view>
				  </view>
				  <view class="u-item">
				  	<view class="num">12</view>
				  	<view class="u-tit">点赞</view>
				  </view>
				  <view class="u-item">
				  	<view class="num">12</view>
				  	<view class="u-tit">点赞</view>
				  </view>
			  </view>
		  </view>
		</view>
		<view class="listBox">
			<view class="list">
				<view class="list-item" v-for="(item, index) in menuList" :key="index" @click="handleMenuClick(item)">
					<uni-icons :type="item.icon" size="22" color="#666666"></uni-icons>
					<text class="item-title">{{ item.title }}</text>
					<uni-icons type="arrowright" size="16" color="#ccc"></uni-icons>
				</view>
			</view>
		</view>
	<up-popup :show="show" @close="close" closeable round="20">
		<view class="popup">
			<view class="title">
				获取您的昵称、头像
			</view>
			<view class="flex">
				<view class="label">获取用户头像：
				</view>
				<button class="avatar-wrapper" open-type="chooseAvatar" @chooseavatar="chooseavatar">
					<image class="avatar" :src="userInfo.avatarUrl"></image>
				</button>
		</view>
		    <view class="flex">
				<view class="label">
					获取用户昵称：
				</view>
				<input type="nickname" @input="changeName" />
		</view>
	<button size="default" type="primary" @click="userSubmit">确定</button>
	</view>
	</up-popup>
	</view>
</template>

<script setup>
	import {ref,reactive} from 'vue'
	import {login,getUserInfo} from '@/api/api.js'
    import {onLoad} from '@dcloudio/uni-app'
	
	onLoad(async ()=>{
		//免登逻辑
		if(uni.getStorageSync('token') && !uni.getStorageSync('userInfo')){
			const {avatarUrl,nickName} = await getUserInfo()
			userInfo.avatarUrl = avatarUrl
			userInfo.nickName = nickName
		}else if(uni.getStorageSync('token') && uni.getStorageSync('userInfo')){
			  const {avatarUrl,nickName} = JSON.parse(uni.getStorageSync('userInfo'))
			  userInfo.avatarUrl = avatarUrl
			  userInfo.nickName = nickName
			}
	})
	const userInfo = reactive({
		nickName:'',
		avatarUrl:''
	})
	
	// 菜单配置，避免重复创建对象
	const menuList = [
		{ title: '个人信息', icon: 'person' },
		{ title: '我的购物车', icon: 'cart' },
		{ title: '用户反馈', icon: 'chatboxes' },
		{ title: '我的邮件', icon: 'email' },
		{ title: '分享有礼', icon: 'share' }
	]
	
	const show = ref(false)
	
	// 处理菜单点击
	const handleMenuClick = (item) => {
		console.log('点击菜单:', item.title)
	}
		
	const userSubmit = ()=>{
		uni.setStorageSync('userInfo',JSON.stringify(userInfo))
		show.value = false
	}
		
	const close = ()=>{
		show.value = false
	}
	const chooseavatar = (e)=>{
		userInfo.avatarUrl = e.detail.avatarUrl
	} 
	const changeName = (e)=>{
		userInfo.nickName = e.detail.value
	}
		
	const setFun = ()=>{
		//给用户一个确认的提醒
		uni.showModal({
			title:"温馨提示",
			content:'亲，授权微信登录后才能正常使用小程序',
			success(res){
				// if(res.confirm){
				// 	uni.getUserProfile({
				// 		desc:'获取用户头像和昵称',
				// 		success(res){
				// 			console.log(res,'success')
				// 		},
				// 		fail(err){
				// 			console.log(err,'fail')
				// 		}
				// 	})
				// }
				uni.login({
					success:async(data)=>{
						console.log(data)
						//返回了code
						// await将异步变成同步
						const {token} = await login(data.code)
						console.log("1111",token)
						//把token放到缓存里
						uni.setStorageSync('token',token)
						// 根据token获取用户信息
						const {avatarUrl,nickName} = await getUserInfo()
						userInfo.avatarUrl = avatarUrl
						userInfo.nickName = nickName
						show.value = true
					}
				})
			}
		})
	}
</script>

<style lang="scss" scoped>
.content{
	height: 100vh;
	background-color: #f5f5f5;
		
	.topBox{
		width: 100%;
		position: relative;
		z-index: 1;
		overflow: hidden;
		padding: 40rpx 20rpx 40rpx;
		box-sizing: border-box;
	}
	.topBox::after{
		content: "";
		width: 140%;
		height: 200px;
		position: absolute;
		z-index: -1;
		top:0;
		left: -20%;
		background-color: #00aaff;
		border-radius: 0 0 50% 50%;
	}
	.setbox{
		display: flex;
		justify-content: space-between;
		align-items: center;
		.set-left{
			width: 18%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			.txt{
				color:#fff;
				font-size: 30rpx;
			}
		}
		.set-right{
			width: 18%;
			display: flex;
			justify-content: space-between;
			align-items: center;
		}
	}
	.users{
		margin-top:35rpx;
		padding:30rpx;
		box-sizing: border-box;
		height: 280rpx;
		background-color: #fff;
		box-shadow: 1px 10rpx 20rpx #ececec;
		border-radius: 16rpx;
		.u-top{
			display: flex;
			justify-content: flex-start;
			align-items: center;
			margin-bottom: 30rpx;
			image{
				width: 100rpx;
                height: 100rpx;
                border-radius: 50%;
                margin-right: 20rpx;
			}
			.tit{
				font-size: 30rpx;
				font-weight: 700;
				color:#333
			}
		}
		.u-bottom{
			display: flex;
			justify-content: space-around;
			align-items: center;
			.u-item{
				text-align: center;
				
				.num{
					color:#000;
					font-size: 33rpx;
					font-weight: 700;
				}
				.u-tit{
					color:#757575;
					font-size: 26rpx;
					margin-top: 10rpx;
				}
			}
		}
	}
	.listBox{
		padding:20rpx;
		box-sizing: border-box;
		border-radius: 12rpx;
		background-color: #fff;
		margin-top: 20rpx;
		
		.list-item {
			display: flex;
			align-items: center;
			padding: 24rpx 0;
			border-bottom: 1px solid #f5f5f5;
			
			&:last-child {
				border-bottom: none;
			}
			
			.item-title {
				flex: 1;
				margin-left: 20rpx;
				font-size: 28rpx;
				color: #333;
			}
		}
	}
	.popup{
		padding:20rpx;
		border-radius: 20rpx 20rpx 0 0;
		.title{
			font-size: 40rpx;
			margin-bottom: 20rpx;
			text-align: center;
		}
		.flex{
			display: flex;
			justify-content: flex-start;
			align-items: center;
			border-bottom: 1px solid #f5f5f5;
			padding:24rpx 0;
		}
		image{
			width: 70rpx;
			height: 70rpx;
		}
		.avatar-wrapper{
			border: none;
			border-radius: 10rpx;
			width:70rpx;
			height: 70rpx;
			margin-left:20rpx;
			padding: 0;
		}
	}
}