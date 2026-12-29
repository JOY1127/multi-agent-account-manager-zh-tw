export const traditionalChinese: Readonly<Record<string, string>> = {
  // 範例：左側保留簡體 Key，右側填繁體台灣用語
  "设置": "設定",
  "账号管理": "帳號管理",
};

export const backendExactZhTW: Readonly<Record<string, string>> = {
  // 後端精確比對的錯誤或提示訊息
};

export const backendPatternRulesZhTW: ReadonlyArray<
  readonly [RegExp, (...args: string[]) => string]
> = [
  // 後端動態訊息的繁體轉換規則
];
