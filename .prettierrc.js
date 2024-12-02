module.exports = {
  overrides: [
    {
      files: ['*.nvue'],
      options: {
        parser: 'vue',
      },
    },
  ],
  // 一行最多120个字符
  // default: 80, 注意如果格式化Markdown不想应用该规则，可以设置proseWrap: 'never'
  printWidth: 120,
  // 使用 2 个空格缩进
  // default: 2
  tabWidth: 2,
  // 不使用缩进符，而使用空格
  useTabs: false,
  // 行尾需要有分号
  semi: true,
  // 使用单引号
  // JSX忽略此规则
  singleQuote: true,
  // 对象的 key 仅在必要时用引号
  // default: 'as-needed'
  quoteProps: 'as-needed',
  // jsx 不使用单引号，而使用双引号
  jsxSingleQuote: false,
  // 末尾需要有逗号
  trailingComma: 'all',
  // 大括号内的首尾需要空格
  // { foo: bar }
  bracketSpacing: true,
  // HTML元素中的 > 需要换行
  // HTML, JSX, Vue, Angular
  bracketSameLine: false,
  // Deprecated in v2.4.0
  // jsxBracketSameLine: false,

  // 箭头函数，只有一个参数的时候，也需要括号, 原因：添加类型注解，默认值等情况
  // v2.0.0 default: 'always'
  arrowParens: 'always',
  // 每个文件格式化的范围是文件的全部内容
  rangeStart: 0,
  rangeEnd: Infinity,
  // 不需要写文件开头的 @prettier，@format，代码库过渡的时候可以使用
  requirePragma: false,
  // 不需要自动在文件开头插入 @prettier
  insertPragma: false,
  // 使用默认的折行标准
  proseWrap: 'preserve',
  // 根据显示样式决定 html 要不要折行
  htmlWhitespaceSensitivity: 'css',
  // vue 文件中的 script 和 style 内不用缩进
  vueIndentScriptAndStyle: false,
  // 换行符使用 lf
  endOfLine: 'lf',
  // 格式化嵌入的内容
  embeddedLanguageFormatting: 'auto',
};
