<template>
  <div id="userRegisterPage">
    <h1 class="title">Zero-code generation platform</h1>
    <div class="desc">Create an account and start building without writing code.</div>
    <a-form :model="formState" name="register" autocomplete="off" @finish="handleSubmit">
      <a-form-item
        name="userAccount"
        :rules="[
          { required: true, message: 'Please input your username!' },
          { min: 2, message: 'Username length must be at least 2 characters!' },
        ]"
      >
        <a-input v-model:value="formState.userAccount" placeholder="Please input your username!" />
      </a-form-item>

      <a-form-item
        name="userPassword"
        :rules="[
          { required: true, message: 'Please input your password!' },
          { min: 5, message: 'Password length must be at least 5 characters!' },
        ]"
      >
        <a-input-password
          v-model:value="formState.userPassword"
          placeholder="Please input your password!"
        />
      </a-form-item>

      <a-form-item
        name="checkPassword"
        :rules="[
          { required: true, message: 'Please confirm your password!' },
          { min: 5, message: 'Confirm password length must be at least 5 characters!' },
          { validator: validateCheckPassword },
        ]"
      >
        <a-input-password
          v-model:value="formState.checkPassword"
          placeholder="Please confirm your password!"
        />
      </a-form-item>

      <div class="tips">
        Already have an account?
        <RouterLink to="/user/login">Log in now!</RouterLink>
      </div>

      <a-form-item>
        <a-button type="primary" html-type="submit" style="width: 100%"> Register </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { userRegister } from '@/api/userController.ts'
import { message } from 'ant-design-vue'
import type { Rule } from 'ant-design-vue/es/form'

const formState = reactive<API.UserRegisterRequest>({
  userAccount: '',
  userPassword: '',
  checkPassword: '',
})

const router = useRouter()

const validateCheckPassword = async (_rule: Rule, value: string) => {
  if (value && value !== formState.userPassword) {
    return Promise.reject('The two passwords do not match!')
  }
  return Promise.resolve()
}

/**
 * 提交表单
 */
const handleSubmit = async (values: API.UserRegisterRequest) => {
  const res = await userRegister(values)
  if (res.data.code === 0 && res.data.data) {
    message.success('Register successfully!')
    router.push({
      path: '/user/login',
      replace: true,
    })
  } else {
    message.error('Register failed!' + res.data.message)
  }
}
</script>

<style scoped>
#userRegisterPage {
  max-width: 400px;
  margin: 0 auto;
}

.title {
  text-align: center;
  margin-bottom: 20px;
}

.desc {
  text-align: center;
  color: #bbb;
  margin-bottom: 40px;
}

.tips {
  font-size: 20px;
  color: #bbbbbb;
  margin-bottom: 13px;
  text-align: right;
}
</style>
