<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside width="220px" class="aside">
      <div class="logo">
        <el-icon :size="24"><DataAnalysis /></el-icon>
        <span>积分中枢平台</span>
      </div>
      <el-menu
        :default-active="currentPath"
        class="menu"
        router
      >
        <el-sub-menu index="/points">
          <template #title>
            <el-icon><Coin /></el-icon>
            <span>积分管理</span>
          </template>
          <el-menu-item index="/points/balance">积分余额</el-menu-item>
          <el-menu-item index="/points/record">积分流水</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/coupon">
          <template #title>
            <el-icon><Ticket /></el-icon>
            <span>优惠券管理</span>
          </template>
          <el-menu-item index="/coupon/list">优惠券列表</el-menu-item>
          <el-menu-item index="/coupon/record">兑换记录</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/config">
          <template #title>
            <el-icon><Setting /></el-icon>
            <span>规则配置</span>
          </template>
          <el-menu-item index="/config/ratio">兑换比例</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/report">
          <template #title>
            <el-icon><DataLine /></el-icon>
            <span>数据报表</span>
          </template>
          <el-menu-item index="/report/index">数据统计</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <el-container>
      <!-- 顶部 -->
      <el-header class="header">
        <div class="header-title">{{ pageTitle }}</div>
        <div class="header-user">
          <el-dropdown>
            <span class="user-name">
              <el-icon><User /></el-icon>
              运营人员
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主内容 -->
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DataAnalysis, Coin, Ticket, Setting, DataLine, User } from '@element-plus/icons-vue'

const route = useRoute()
const currentPath = computed(() => route.path)

const pageTitle = computed(() => route.name || '积分管理')
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.layout-container {
  height: 100vh;
}

.aside {
  background: #1d2939;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid #2d3a4f;
}

.menu,
.menu .el-menu {
  background-color: transparent !important;
  border-right: none;
}

.menu .el-menu-item,
.menu .el-sub-menu__title {
  color: #8b949e;
  background-color: transparent !important;
  transition: all 0.3s;
}

.menu .el-menu-item:hover,
.menu .el-sub-menu__title:hover {
  background-color: rgba(255, 255, 255, 0.05) !important;
  color: #fff !important;
}

.menu .el-menu-item.is-active {
  background-color: #409eff !important;
  color: #fff !important;
}

.menu .el-sub-menu.is-active > .el-sub-menu__title {
  color: #409eff;
}

.header {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e8e8e8;
  padding: 0 20px;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.header-user {
  display: flex;
  align-items: center;
}

.user-name {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  color: #666;
}

.main {
  background: #f5f7fa;
  padding: 20px;
}
</style>