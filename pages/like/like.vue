<template>
	<view class="like">
		<view class="jj tj-list">
			<!-- Fixed: changed likeList to likelist -->
			<view class="item" v-for="(item,index) in likelist" :key="index">
				<image :src="item.img" mode="aspectFill"></image>
				<view class="topFixed">
					喜欢
				</view>
				<view class="infos">
					<view class="tit">
						{{item.title}}
					</view>
					<view class="desc">
						<text class="text">{{item.introduce}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {ref,reactive} from 'vue'
	import {onLoad} from '@dcloudio/uni-app'
	import {likeList} from '../../api/api.js'
	
	const likelist = ref([])
	onLoad(()=>{
		console.log(11111)
		likeList().then(res=>{
			console.log("我的喜欢",res)
			// Fixed: assign data to likelist
			likelist.value = res
		})
	})
</script>

<style lang="scss">
	.like {
		padding:20rpx;
		box-sizing: border-box;
		
		.tj-list {
			display: flex;
			justify-content: space-between;
			flex-wrap: wrap;
			
			.item {
				width: 48%;
				position: relative;
				margin-bottom: 20rpx;
				box-shadow: 1px 2px 3pc #e5e5e5;
				border-radius: 20rpx 20rpx 0 0;
				overflow: hidden;
				image {
					width: 100%;
					height: 200rpx;
				}
				
				.topFixed {
					position: absolute;
					top: 0;
					right: 0;
					background-color:#ff5500;
					color: #fff;
					// padding: 8rpx 16rpx;
					border-radius: 0 20rpx 0 20rpx;
					font-size: 22rpx;
					text-align: center;
					padding: 5rpx 20rpx;
					box-sizing: border-box;
				}
				
				.infos {
					padding: 20rpx 15rpx;
					
					.tit {
						font-size: 28rpx;
						font-weight: 700;
						color: #111;
						margin-bottom: 15rpx;
						overflow: hidden;
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2;
						text-overflow: ellipsis;
					}
					
					.desc {
						display: flex;
						justify-content: flex-start;
						align-items:center;
						.text {
							font-size: 26rpx;
							color: #8a8a8a;
							overflow: hidden;
							line-height: 1.6;
							display: -webkit-box;
							-webkit-box-orient: vertical;
							-webkit-line-clamp: 2;
							text-overflow: ellipsis;
						}
					}
				}
			}
		}
	}
</style>
