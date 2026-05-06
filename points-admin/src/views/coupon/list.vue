<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>优惠券列表</span>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="业态类型">
          <el-select v-model="searchForm.bizType" placeholder="请选择" clearable>
            <el-option label="充电" value="charging" />
            <el-option label="站内便利店" value="store" />
            <el-option label="无人零售" value="vending" />
            <el-option label="线上商城" value="mall" />
          </el-select>
        </el-form-item>
        <el-form-item label="券类型">
          <el-select v-model="searchForm.couponType" placeholder="请选择" clearable>
            <el-option label="满减券" value="discount" />
            <el-option label="折扣券" value="voucher" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" v-loading="loading" class="table">
        <el-table-column prop="id" label="券ID" width="80" />
        <el-table-column prop="bizType" label="业态类型">
          <template #default="{ row }">
            <el-tag>{{ getBizTypeText(row.bizType) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="couponType" label="券类型">
          <template #default="{ row }">
            <el-tag :type="row.couponType === 'discount' ? 'warning' : 'primary'">
              {{ row.couponType === 'discount' ? '满减券' : '折扣券' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="优惠券名称" />
        <el-table-column prop="threshold" label="使用门槛">
          <template #default="{ row }">
            {{ row.threshold ? `满${row.threshold}可用` : '无门槛' }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存数量" />
        <el-table-column prop="costPoints" label="兑换积分">
          <template #default="{ row }">
            <span class="points">{{ row.costPoints }}分</span>
          </template>
        </el-table-column>
        <el-table-column prop="validPeriod" label="有效期说明" />
        <el-table-column label="操作" width="120">
          <template #default="{ row }">
            <el-button
              v-if="row.status === 'pending'"
              link
              type="success"
              @click="handlePublish(row)"
            >上架</el-button>
            <el-button
              v-else-if="row.status === 'issued'"
              link
              type="warning"
              @click="handleUnpublish(row)"
            >下架</el-button>
            <span v-else class="no-action">-</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const searchForm = reactive({
  bizType: '',
  couponType: '',
  status: ''
})

const loading = ref(false)
const tableData = ref([])

const mockData = [
  { id: 1001, name: '充电服务满100减10优惠券', bizType: 'charging', couponType: 'discount', amount: 10, discount: null, threshold: 100, stock: 672, costPoints: 500, validPeriod: '领取后30天有效', status: 'issued' },
  { id: 1002, name: '站内便利店满50减5优惠券', bizType: 'store', couponType: 'discount', amount: 5, discount: null, threshold: 50, stock: 440, costPoints: 250, validPeriod: '领取后30天有效', status: 'issued' },
  { id: 1003, name: '线上商城无门槛5元券', bizType: 'mall', couponType: 'discount', amount: 5, discount: null, threshold: 0, stock: 0, costPoints: 100, validPeriod: '领取后30天有效', status: 'used' },
  { id: 1004, name: '无人零售8折优惠券', bizType: 'vending', couponType: 'voucher', amount: null, discount: 8, threshold: 100, stock: 200, costPoints: 300, validPeriod: '领取后7天有效', status: 'issued' },
  { id: 1005, name: '充电服务满200减20优惠券', bizType: 'charging', couponType: 'discount', amount: 20, discount: null, threshold: 200, stock: 1000, costPoints: 800, validPeriod: '领取后30天有效', status: 'pending' }
]

const getBizTypeText = (bizType) => {
  const map = { charging: '充电', store: '站内便利店', vending: '无人零售', mall: '线上商城' }
  return map[bizType] || bizType
}

const getStatusType = (status) => {
  const map = { pending: 'info', issued: 'success', used: 'warning', expired: 'danger' }
  return map[status] || 'info'
}

const getStatusText = (status) => {
  const map = { pending: '待发放', issued: '已发放', used: '已使用', expired: '已过期' }
  return map[status] || status
}

const handleSearch = () => {
  loading.value = true
  setTimeout(() => {
    let result = [...mockData]
    if (searchForm.bizType) {
      result = result.filter(item => item.bizType === searchForm.bizType)
    }
    if (searchForm.couponType) {
      result = result.filter(item => item.couponType === searchForm.couponType)
    }
    if (searchForm.status) {
      result = result.filter(item => item.status === searchForm.status)
    }
    tableData.value = result
    loading.value = false
  }, 300)
}

const handlePublish = (row) => {
  row.status = 'issued'
  ElMessage.success('上架成功')
  handleSearch()
}

const handleUnpublish = (row) => {
  row.status = 'pending'
  ElMessage.success('下架成功')
  handleSearch()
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

.points {
  color: #667eea;
  font-weight: 600;
}

.table {
  margin-top: 20px;
}

.no-action {
  color: #ccc;
}
</style>