<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>积分流水记录</span>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="手机号">
          <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable />
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" v-loading="loading" class="table">
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="type" label="类型">
          <template #default="{ row }">
            <el-tag :type="row.type === 'earn' ? 'success' : 'danger'">
              {{ row.type === 'earn' ? '获得' : '消耗' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="points" label="积分">
          <template #default="{ row }">
            <span :class="row.type === 'earn' ? 'points-add' : 'points-minus'">
              {{ row.type === 'earn' ? '+' : '-' }}{{ row.points }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="bizType" label="业态类型">
          <template #default="{ row }">
            <el-tag>{{ getBizTypeText(row.bizType) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="消费金额">
          <template #default="{ row }">
            <span v-if="row.amount">¥{{ row.amount }}</span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="consumeTime" label="消费时间" />
        <el-table-column prop="ratio" label="积分兑换比例">
          <template #default="{ row }">
            <span v-if="row.ratio">{{ row.ratio }}:1</span>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderId" label="订单号" />
        <el-table-column prop="createdAt" label="创建时间" />
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.size"
        :total="pagination.total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        class="pagination"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const searchForm = reactive({
  phone: '',
  dateRange: null
})

const loading = ref(false)
const tableData = ref([])

const mockData = [
  { phone: '13800138000', type: 'earn', points: 1000, bizType: 'charging', amount: 100, consumeTime: '2026-04-21 10:30:00', ratio: '10', orderId: 'ORD20260421001', createdAt: '2026-04-21 10:30:05' },
  { phone: '13800138000', type: 'earn', points: 500, bizType: 'store', amount: 50, consumeTime: '2026-04-21 09:15:00', ratio: '10', orderId: 'ORD20260421002', createdAt: '2026-04-21 09:15:03' },
  { phone: '13800138000', type: 'earn', points: 200, bizType: 'mall', amount: 20, consumeTime: '2026-04-20 16:20:00', ratio: '10', orderId: 'ORD20260420003', createdAt: '2026-04-20 16:20:02' },
  { phone: '13900139000', type: 'earn', points: 3000, bizType: 'charging', amount: 300, consumeTime: '2026-04-20 14:00:00', ratio: '10', orderId: 'ORD20260420004', createdAt: '2026-04-20 14:00:04' },
  { phone: '13800138000', type: 'spent', points: 500, bizType: 'vending', amount: null, consumeTime: null, ratio: null, orderId: 'EXC20260420001', createdAt: '2026-04-20 11:30:00' }
]

const getBizTypeText = (bizType) => {
  const map = { charging: '充电', store: '站内便利店', vending: '无人零售', mall: '线上商城' }
  return map[bizType] || bizType
}

const pagination = reactive({
  page: 1,
  size: 10,
  total: 5
})

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    tableData.value = mockData
    loading.value = false
  }, 500)
}

const handleReset = () => {
  searchForm.phone = ''
  searchForm.dateRange = null
  tableData.value = mockData
}

handleSearch()
</script>

<style scoped>
.page {
  width: 100%;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
}

.search-form {
  margin-bottom: 20px;
}

.points-add {
  color: #22c55e;
  font-weight: 600;
}

.points-minus {
  color: #ef4444;
  font-weight: 600;
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
  display: flex;
}
</style>