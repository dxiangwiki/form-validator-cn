// 定义校验函数类型
type ValidateFn = (value: any) => string | null

// 单个字段校验
function validateField(value: any, rules: ValidateFn[]) {
  for (const rule of rules) {
    const msg = rule(value)
    if (msg) return msg
  }
  return null
}

// 批量表单校验
function validate(
  form: Record<string, any>,
  schema: Record<string, ValidateFn[]>
) {
  const errors: Record<string, string> = {}

  for (const key in schema) {
    const err = validateField(form[key], schema[key])
    if (err) {
      errors[key] = err
    }
  }

  return Object.keys(errors).length === 0 ? null : errors
}

// 导入所有规则
import { required, mobile, email, idCard, password } from './rules/index'

// 导出
export const validator = {
  validate,
  validateField,
  required,
  mobile,
  email,
  idCard,
  password,
}

export default validator