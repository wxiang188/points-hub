<template>
  <div class="page">
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-value">{{ stats.pointsIssued }}</div>
          <div class="stat-label">积分发放总量</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-value">{{ stats.pointsSpent }}</div>
          <div class="stat-label">积分兑换总量</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-value">{{ stats.couponsIssued }}</div>
          <div class="stat-label">优惠券发放量</div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-value">{{ stats.usageRate }}%</div>
          <div class="stat-label">券使用率</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">积分发放趋势</div>
          </template>
          <div class="chart-placeholder">
            <div class="chart-bars">
              <div class="bar" v-for="(val, idx) in pointsTrend" :key="idx" :style="{ height: val + '%' }">
                <span class="bar-label">{{ val }}</span>
              </div>
            </div>
            <div class="chart-xaxis">
              <span v-for="day in days" :key="day">{{ day }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="card-header">各业态积分占比</div>
          </template>
          <div class="chart-placeholder">
            <div class="pie-chart">
              <div class="pie-item" v-for="item in bizDist" :key="item.name">
                <span class="pie-dot" :style="{ background: item.color }"></span>
                <span class="pie-name">{{ item.name }}</span>
                <span class="pie-value">{{ item.value }}%</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :span="24">
        <el-card>
          <template #header>
            <div class="card-header">优惠券发放明细</div>
          </template>
          <el-table :data="couponTable" class="table">
            <el-table-column prop="name" label="优惠券" />
            <el-table-column prop="issued" label="发放数量" />
            <el-table-column prop="used" label="使用数量" />
            <el-table-column prop="usageRate" label="使用率">
              <template #default="{ row }">
                <span class="rate-value">{{ row.usageRate }}%</span>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const stats = ref({
  pointsIssued: '52,850',
  pointsSpent: '28,640',
  couponsIssued: '3,850',
  usageRate: 68.5
})

const pointsTrend = ref([65, 80, 45, 70, 90, 55, 75])
const days = ref(['周一', '周二', '周三', '周四', '周五', '周六', '周日'])

const bizDist = ref([
  { name: '充电', value: 45, color: '#409eff' },
  { name: '便利店', value: 25, color: '#67c23a' },
  { name: '无人零售', value: 15, color: '#e6a23c' },
  { name: '线上商城', value: 15, color: '#f56c6c' }
])

const couponTable = ref([
  { name: '满100减10元券', issued: 1000, used: 680, usageRate: 68 },
  { name: '满50减5元券', issued: 2000, used: 1450, usageRate: 72.5 },
  { name: '无门槛5元券', issued: 500, used: 320, usageRate: 64 }
])
</script>

<style scoped>
.page {
  width: 100%;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #409eff;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.chart-row {
  margin-bottom: 20px;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
}

.chart-placeholder {
  height: 250px;
  padding: 20px;
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 200px;
  border-bottom: 1px solid #eee;
}

.bar {
  width: 40px;
  background: linear-gradient(to top, #409eff, #79bbff);
  border-radius: 4px 4px 0 0;
  position: relative;
}

.bar-label {
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  color: #666;
}

.chart-xaxis {
  display: flex;
  justify-content: space-around;
  margin-top: 10px;
  font-size: 12px;
  color: #999;
}

.pie-chart {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.pie-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pie-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.pie-name {
  flex: 1;
}

.pie-value {
  font-weight: 600;
  color: #666;
}

.table {
  margin-top: 20px;
}

.rate-value {
  color: #67c23a;
  font-weight: 600;
}
</style>