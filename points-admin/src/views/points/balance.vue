<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>积分余额查询</span>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="手机号">
          <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" v-loading="loading" class="table">
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="balance" label="积分余额">
          <template #default="{ row }">
            <span class="points-value">{{ row.balance }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="totalEarned" label="累计获得" />
        <el-table-column prop="totalSpent" label="累计消耗" />
        <el-table-column prop="updatedAt" label="最后变动时间" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const searchForm = reactive({
  phone: ''
})

const loading = ref(false)
const tableData = ref([])

const mockData = [
  {
    phone: '13800138000',
    balance: 5280,
    totalEarned: 10000,
    totalSpent: 4720,
    updatedAt: '2026-04-21 10:30:00'
  },
  {
    phone: '13900139000',
    balance: 3150,
    totalEarned: 5000,
    totalSpent: 1850,
    updatedAt: '2026-04-20 15:20:00'
  }
]

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    if (searchForm.phone) {
      tableData.value = mockData.filter(item => item.phone.includes(searchForm.phone))
    } else {
      tableData.value = mockData
    }
    loading.value = false
  }, 500)
}

const handleReset = () => {
  searchForm.phone = ''
  tableData.value = mockData
}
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

.points-value {
  color: #f59e0b;
  font-weight: 600;
}

.table {
  margin-top: 20px;
}
</style>