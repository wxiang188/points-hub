<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>优惠券兑换记录</span>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="手机号">
          <el-input v-model="searchForm.phone" placeholder="请输入手机号" clearable />
        </el-form-item>
        <el-form-item label="优惠券">
          <el-select v-model="searchForm.couponId" placeholder="请选择" clearable>
            <el-option
              v-for="coupon in coupons"
              :key="coupon.id"
              :label="coupon.name"
              :value="coupon.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" v-loading="loading" class="table">
        <el-table-column prop="phone" label="手机号" />
        <el-table-column prop="couponName" label="优惠券" />
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-tag :type="row.status === 'used' ? 'success' : 'warning'">
              {{ row.status === 'used' ? '已使用' : '未使用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="exchangedAt" label="兑换时间" />
        <el-table-column prop="usedAt" label="使用时间" />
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
  couponId: ''
})

const loading = ref(false)
const tableData = ref([])

const coupons = [
  { id: 1, name: '满100减10元券' },
  { id: 2, name: '满50减5元券' }
]

const mockData = [
  { phone: '13800138000', couponName: '满100减10元券', status: 'used', exchangedAt: '2026-04-20 10:30:00', usedAt: '2026-04-21 09:15:00' },
  { phone: '13800138000', couponName: '满50减5元券', status: 'unused', exchangedAt: '2026-04-20 11:00:00', usedAt: '-' },
  { phone: '13900139000', couponName: '满100减10元券', status: 'unused', exchangedAt: '2026-04-21 14:20:00', usedAt: '-' },
  { phone: '13900139000', couponName: '满50减5元券', status: 'used', exchangedAt: '2026-04-19 16:00:00', usedAt: '2026-04-20 10:00:00' }
]

const pagination = reactive({
  page: 1,
  size: 10,
  total: 4
})

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    tableData.value = mockData
    loading.value = false
  }, 300)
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

.table {
  margin-top: 20px;
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
  display: flex;
}
</style>