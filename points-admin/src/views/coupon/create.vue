<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑优惠券' : '创建优惠券' }}</span>
        </div>
      </template>

      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px" class="form">
        <el-form-item label="所属业态" prop="industry">
          <el-select v-model="form.industry" placeholder="请选择所属业态" @change="generateName">
            <el-option label="充电服务" value="充电服务" />
            <el-option label="站内便利店" value="站内便利店" />
            <el-option label="无人零售" value="无人零售" />
            <el-option label="线上商城" value="线上商城" />
          </el-select>
        </el-form-item>
        <el-form-item label="优惠券名称" prop="name">
          <el-input v-model="form.name" placeholder="自动生成" />
        </el-form-item>
        <el-form-item label="优惠金额" prop="amount">
          <el-input-number v-model="form.amount" :min="1" :max="1000" @change="handleAmountChange" />
        </el-form-item>
        <el-form-item label="使用门槛" prop="threshold">
          <el-input-number v-model="form.threshold" :min="0" :max="10000" @change="handleThresholdChange" />
          <span class="hint">填0表示无门槛</span>
        </el-form-item>
        <el-form-item label="发放数量" prop="quantity">
          <el-input-number v-model="form.quantity" :min="1" :max="100000" />
        </el-form-item>
        <el-form-item label="有效期" prop="expireDays">
          <el-input-number v-model="form.expireDays" :min="1" :max="365" />
          <span class="hint">天（从兑换开始计算）</span>
        </el-form-item>
        <el-form-item label="适用业态" prop="scope">
          <el-select v-model="form.scope" multiple placeholder="请选择适用业态">
            <el-option label="全业态通用" value="全业态通用" />
            <el-option label="充电" value="充电" />
            <el-option label="站内便利店" value="站内便利店" />
            <el-option label="无人零售" value="无人零售" />
            <el-option label="线上商城" value="线上商城" />
          </el-select>
          <span class="hint">全业态通用为通用券</span>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit">保存</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const formRef = ref()
const isEdit = ref(false)

const form = reactive({
  industry: '',
  name: '',
  amount: 10,
  threshold: 0,
  quantity: 100,
  expireDays: 30,
  scope: [],
  remark: ''
})

const generateName = () => {
  if (!form.industry || !form.amount) return
  const threshold = form.threshold > 0 ? `满${form.threshold}` : ''
  form.name = `${form.industry}${threshold}减${form.amount}优惠券`
}

const handleAmountChange = () => generateName()
const handleThresholdChange = () => generateName()

const rules = {
  industry: [{ required: true, message: '请选择所属业态', trigger: 'change' }],
  name: [{ required: true, message: '请输入优惠券名称', trigger: 'blur' }],
  amount: [{ required: true, message: '请输入优惠金额', trigger: 'blur' }],
  quantity: [{ required: true, message: '请输入发放数量', trigger: 'blur' }],
  expireDays: [{ required: true, message: '请输入有效期', trigger: 'blur' }]
}

const handleSubmit = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (valid) {
    router.push('/coupon/list')
  }
}

const handleCancel = () => {
  router.push('/coupon/list')
}
</script>

<style scoped>
.page {
  width: 100%;
  max-width: 600px;
}

.card-header {
  font-size: 16px;
  font-weight: 600;
}

.form {
  margin-top: 20px;
}

.hint {
  margin-left: 10px;
  color: #999;
  font-size: 12px;
}
</style>