export interface MenuItemConfig {
  key: string
  label: string
  path: string
}

export const menuConfig: MenuItemConfig[] = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About', path: '/about' },
]

export const siteTitle = 'Zero-code generation platform'
