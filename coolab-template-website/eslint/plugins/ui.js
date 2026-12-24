import noNullishInUiExpression from '../rules/no-nullish-in-ui-expression.js';

export default {
  meta: {
    name: 'local-eslint-plugin-ui',
  },
  rules: {
    'no-nullish-in-ui-expression': noNullishInUiExpression,
  },
};
