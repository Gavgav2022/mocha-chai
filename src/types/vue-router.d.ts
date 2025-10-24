declare module 'vue-router' {
  import { RouteRecordRaw } from 'vue-router'
  export function createRouter(options: any): any;
  export function createWebHistory(base?: string): any;
  export type RouteRecordRaw = any;
}
