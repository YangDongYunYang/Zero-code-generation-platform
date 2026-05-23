<template>
  <div class="global-header">
    <div class="header-left">
      <RouterLink to="/" class="brand">
        <img src="/logo.png" alt="logo" class="logo" />
        <span class="site-title">{{ siteTitle }}</span>
      </RouterLink>
      <a-menu
        :selected-keys="selectedKeys"
        mode="horizontal"
        :items="menuItems"
        class="header-menu"
        @click="handleMenuClick"
      />
    </div>
    <div class="header-right">
      <div v-if="loginUserStore.loginUser.id">
        <a-dropdown>
          <a-space>
            <a-avatar :src="loginUserStore.loginUser.userAvatar" />
            {{ loginUserStore.loginUser.userName ?? 'Guest' }}
          </a-space>
          <template #overlay>
            <a-menu>
              <a-menu-item @click="doLogout">
                <LogoutOutlined />
                Log out
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>

      <RouterLink v-else to="/user/login">
        <a-button type="primary">Login</a-button>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { type MenuProps, message } from 'ant-design-vue'
import { siteTitle } from '@/config/menu'
import { HomeOutlined, LogoutOutlined } from '@ant-design/icons-vue'
import { userLogout } from '@/api/userController.ts'
import { useLoginUserStore } from '@/stores/loginUser.ts'

// JS 中引入 Store
const route = useRoute()
const router = useRouter()
const loginUserStore = useLoginUserStore()

const selectedKeys = computed(() => [route.path])
//展示在菜单的路由数组
const menuItems = computed<MenuProps['items']>(() =>filterMenus(originItems))
// const menuItems = computed<MenuProps['items']>(() =>
//   menuConfig.map((item) => ({
//     key: item.key,
//     label: item.label,
//   })),
// )

const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
  router.push(key as string)
}

// 用户注销
const doLogout = async () => {
  const res = await userLogout()
  if (res.data.code === 0) {
    loginUserStore.setLoginUser({
      userName: '未登录',
    })
    message.success('退出登录成功')
    await router.push('/user/login')
  } else {
    message.error('退出登录失败，' + res.data.message)
  }
}

//菜单配置项
const originItems = [
  {
    key: '/',
    icon: () => h(HomeOutlined),
    label: 'Home',
    title: 'Home',
  },
  {
    key: '/admin/userManage',
    label: 'UserManage',
    title: 'UserManage',
  },
]
//过滤菜单项
const filterMenus = (menus = [] as MenuProps['items']) => {
  return menus?.filter((menu) => {
    const menuKey = menu?.key as string
    if (menuKey?.startsWith('/admin')) {
      const loginUser = loginUserStore.loginUser
      if (!loginUser || loginUser.userRole !== 'admin') {
        return false
      }
    }
    return true
  })
}
</script>

<style scoped>
.global-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 24px;
  background: #fff;
}

.header-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  gap: 8px;
}

.brand {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  text-decoration: none;
  color: inherit;
}

.logo {
  width: 32px;
  height: 32px;
  margin-right: 8px;
  object-fit: contain;
}

.site-title {
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}

.header-menu {
  flex: 1;
  min-width: 0;
  border-bottom: none;
  line-height: 64px;
}

.header-right {
  flex-shrink: 0;
  margin-left: 16px;
}

@media (max-width: 768px) {
  .global-header {
    padding: 0 12px;
  }

  .site-title {
    font-size: 16px;
  }

  .header-menu {
    overflow-x: auto;
  }
}

@media (max-width: 480px) {
  .site-title {
    display: none;
  }
}
</style>
