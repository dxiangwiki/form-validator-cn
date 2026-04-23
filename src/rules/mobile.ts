import type { ValidateRule } from '../types'

// 中国手机号正则（支持虚拟运营商、13、14、15、16、17、18、19号段）
const MOBILE_REG = /^1[3-9]\d{9}$/

export const mobile: ValidateRule = (value) => {
  if (!value) return null // 不强制必填
  if (!MOBILE_REG.test(String(value))) {
    return '请输入正确的手机号'
  }
  return null
}