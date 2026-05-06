<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>兑换比例配置</span>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" class="table">
        <el-table-column prop="bizType" label="业态" />
        <el-table-column prop="ratio" label="兑换比例">
          <template #default="{ row }">
            <span class="ratio-value">1元 = {{ row.ratio }}积分</span>
          </template>
        </el-table-column>
        <el-table-column prop="updatedAt" label="最后更新时间" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-dialog v-model="dialogVisible" title="编辑兑换比例" width="400px">
        <el-form :model="editForm" label-width="100px">
          <el-form-item label="业态">
            <el-input v-model="editForm.bizType" disabled />
          </el-form-item>
          <el-form-item label="兑换比例">
            <el-input-number v-model="editForm.ratio" :min="1" :max="100" />
            <span class="hint">积分/元</span>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </template>
      </el-dialog>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const loading = ref(false)
const tableData = ref([])
const dialogVisible = ref(false)

const editForm = reactive({
  bizType: '',
  ratio: 10
})

const mockData = [
  { bizType: '充电', ratio: 10, updatedAt: '2026-04-01 10:00:00' },
  { bizType: '站内便利店', ratio: 10, updatedAt: '2026-04-01 10:00:00' },
  { bizType: '无人零售', ratio: 10, updatedAt: '2026-04-01 10:00:00' },
  { bizType: '线上商城', ratio: 10, updatedAt: '2026-04-01 10:00:00' }
]

const handleEdit = (row) => {
  editForm.bizType = row.bizType
  editForm.ratio = row.ratio
  dialogVisible.value = true
}

const handleSave = () => {
  const item = tableData.value.find(item => item.bizType === editForm.bizType)
  if (item) {
    item.ratio = editForm.ratio
    item.updatedAt = new Date().toLocaleString('zh-CN')
  }
  dialogVisible.value = false
}

setTimeout(() => {
  tableData.value = mockData
}, 300)
</script>

<style scoped>
.page {
  width: 100%;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
}

.table {
  margin-top: 20px;
}

.ratio-value {
  color: #f59e0b;
  font-weight: 600;
}

.hint {
  margin-left: 10px;
  color: #999;
}
</style>