import type { Dropdown, Tooltip, Menu } from 'floating-vue'


declare module 'vue' {
  interface GlobalComponents {
    VDropdown: typeof Dropdown
    VTooltip: typeof Tooltip
    VMenu: typeof Menu
  }
}
