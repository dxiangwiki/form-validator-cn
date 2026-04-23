export type RuleName = 'required' | 'mobile'

export type ValidateRule = (value: any) => string | null
export type RuleMap = Record<RuleName, ValidateRule>