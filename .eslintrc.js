module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
  ],
  parserOptions: {
    parser: '@babel/eslint-parser', // Esto es lo que estaba fallando
    requireConfigFile: false,      // Esto evita que busque archivos de Babel extra
  },
  rules: {
    'no-console': 'off',
    'vue/multi-word-component-names': 'off'
  },
};