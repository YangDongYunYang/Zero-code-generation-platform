<template>
  <div id="userLoginPage">
    <h1 class="title">Zero-code generation platform</h1>
    <div class="desc">Build a complete app without writing a single line of code.</div>
    <a-form :model="formState" name="basic" autocomplete="off" @finish="handleSubmit">
      <a-form-item
        name="userAccount"
        :rules="[{ required: true, message: 'Please input your username!' }]"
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

      <div class="tips">
        Don't have an account?
        <RouterLink to="/user/register">Register now!</RouterLink>
      </div>

      <a-form-item>


        <a-button type="primary" html-type="submit" style="width: 100%"> Log in </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>
<script lang="ts" setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useLoginUserStore } from '@/stores/loginUser.ts'
import { userLogin  } from '@/api/userController.ts'
import { message } from 'ant-design-vue'


const formState = reactive<API.UserLoginRequest>({
  userAccount: '',
  userPassword: '',
})

const router = useRouter()
const loginUserStore = useLoginUserStore()
/**
 * 提交表单
 */
const handleSubmit = async (values: any) => {
  const res = await userLogin(values)
  //登录成功，把登录态保存到全局状态中
  if (res.data.code === 0 && res.data.data) {
    await loginUserStore.fetchLoginUser()
    message.success('Login successfully!')
    router.push({
      path: '/',
      replace: true,
    })
  } else {
    message.error('Login failed!' + res.data.message)
  }
}

</script>
<style scoped>
#userLoginPage {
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
