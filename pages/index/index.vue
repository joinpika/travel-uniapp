<template>
	<view class="content">
		<up-search placeholder="搜索经典" v-model="keyword" bg-color="#e3e3e3"></up-search>
		<up-swiper v-if="bannerList.length" :list='bannerList' keyName="image" showTitle radius="8" :autoplay="true" height="160"></up-swiper>
	    <up-notice-bar text="项目数据仅为示例,非真实数据"></up-notice-bar>
		<!-- 瀑布流 -->
		<view class="list">
			<up-waterfall v-model="flowList" ref="uWaterfallRef" columns="2">
				 <!-- <template v-slot:left="{leftList}"> -->
					 <template v-slot:column="{colList}">
					 <!-- <view class="demo-water" v-for="(item,index) in leftList" :key="index"> -->
					 <view class="demo-water" v-for="(item,index) in colList" :key="index" @click="getDetail(item)">
						 <up-lazy-load threshold="-450" border-radius="10" :image="item.img" :index="index"></up-lazy-load>
						 <view class="demo-title">
						 	{{item.title}}
						 </view>
						 <view class="demo-price">
						 	{{item.times}}
						 </view>
<!-- 						 <view class="u-flex u-items-center u-m-t-10" style="line-height: 1;">
						     <up-tag :text="item.tag[0]" size="mini" type="warning" shape="circle" plain style="height: 44rpx; line-height: 44rpx;"></up-tag>
						     <up-tag :text="item.tag[1]" size="mini" shape="circle" plain class="u-m-l-20" style="height: 44rpx; line-height: 44rpx;"></up-tag>
						 </view> -->
						<view class="demo-tag">
						 	<view class="demo-tag-owner">
						 		{{item.tag[0]}}
						 	</view>
							<view class="demo-tag-text">
								{{item.tag[1]}}
							</view>
						 </view>
						 <!-- <view v-if="item.isDot" style="position: absolute; top: 20rpx; right: 20rpx;">
						     <up-badge :value="item.isDot" type="error" shape="horn"></up-badge>
						 </view> -->
						<view class="isDot" v-if="item.isDot">
						 	{{item.isDot}}
						 </view>
					 </view>
				 </template>
				</up-waterfall>
		</view>
		<view v-if="showTopBtn" class="topClass" @click="toTop">
			<up-icon name="arrow-upward" color="#fff" size="28"></up-icon>
		</view>
	</view>
</template>

<script setup>
	import {getBanner,getHomeList} from '../../api/api.js'
	import {onLoad,onReachBottom,onPageScroll} from '@dcloudio/uni-app'
	import {ref,reactive} from 'vue'
	
	const keyword = ref('')
	const bannerList = ref([])
	const flowList = ref([])
	const showTopBtn=ref(0)
	let scrollTimer = null
	let isLoading = false
	
	onLoad(()=>{
		getBanner().then(res=>{
			bannerList.value = res.bannerList
		})
		getHomeList().then(res=>{
			flowList.value = res
		})
	})
	
	// 滚动时监听 - 节流优化
	onPageScroll((e)=>{
		if(scrollTimer) return
		scrollTimer = setTimeout(() => {
			showTopBtn.value = e.scrollTop > 600 ? 1 : 0
			scrollTimer = null
		}, 100)
	})
	
	// 触底加载 - 防止重复请求
	onReachBottom(()=>{
		if(isLoading) return
		isLoading = true
		setTimeout(()=>{
			addRandomData()
			isLoading = false
		},1000)
	})
	
	// 模拟后端返回的数据
		
	const addRandomData=()=>{
		for(let i = 0;i<10; i++){
			let index = uni.$u.random(0,flowList.length-1)
			let item = JSON.parse(JSON.stringify(flowList.value[index]))
			item.id = uni.$u.guid()
			flowList.value.push(item)
		}
	}
	
		// 置顶
	const toTop=()=>{
		uni.pageScrollTo({
			scrollTop:0,
			duration:300
		})
	}
	
		// 跳转详情
	const getDetail = (item)=>{
		const can = JSON.stringify(item)
		console.log(can,"跳转详情")
		uni.navigateTo({
			url:`/pages/detail/detail?item=${encodeURIComponent(can)}`
		})
	}
	
</script>

<style lang="scss" scoped>
	.content{
		padding:20rpx;
	}
	.list{
		margin: 30rpx 0;
		.demo-water{
			margin: 10rpx 10rpx 10rpx 0;
			background-color: #fff;
			border-radius: 16rpx;
			padding: 16rpx;
			position: relative;
			.demo-title{
				font-size: 30rpx;
				margin-top:10rpx;
				color:#303133;
			}
			.demo-price{
				font-size: 24rpx;
				margin-top:10rpx;
				color:#777;
			}
			.demo-tag{
				display: flex;
				margin-top: 10rpx;
				.demo-tag-owner{
					border:1px solid rgb(252,163,129);
					color:#ffaa00;
					font-size: 20rpx;
					display: flex;
					align-items: center;
					padding: 4rpx 14rpx;
					border-radius: 50rpx;
				}
				.demo-tag-text{
					border:1px solid #00aaff;
					color:#00aaff;
					margin-left:20rpx;
					font-size: 20rpx;
					display: flex;
					align-items: center;
					padding: 4rpx 14rpx;
					border-radius: 50rpx;
				}
			}
		}
		.isDot{
			position: absolute;
			top:20rpx;
			right:20rpx;
			font-size: 24rpx;
			color: #fff;
			line-height: 32rpx;
			background-color: #ff0000;
			text-align: center;
			border-radius:10rpx;
			padding:4rpx 10rpx;
		}
	}
	.topClass{
		position: fixed;
		bottom:120rpx;
		right:30rpx;
		background-color: rgba(0,0,0,0.5);
		padding: 20rpx;
		width: 44rpx;
height: 44rpx;
border-radius: 40rpx;
display: flex;
justify-content: center;
align-items: center;
	}
	
</style>
