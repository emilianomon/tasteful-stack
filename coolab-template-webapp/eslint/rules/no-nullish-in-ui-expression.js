import ts from 'typescript';

const NULLISH_FLAGS = ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Void;

function hasNullishType(type) {
  if((type.flags & NULLISH_FLAGS) !== 0) {
    return true;
  }

  if(type.isUnion()) {
    const hasNullish = type.types.some(hasNullishType);
    return hasNullish;
  }

  return false;
}

export default {
  create(context) {
    const parserServices = context.sourceCode.parserServices;
    const hasTypeServices = Boolean(
      parserServices?.program && parserServices?.esTreeNodeToTSNodeMap,
    );

    if(!hasTypeServices) {
      return {};
    }

    const checker = parserServices.program.getTypeChecker();
    const visitedExpressions = new WeakSet();

    const visitors = {
      SvelteMustacheTag(node) {
        if(node.parent?.type === 'SvelteAttribute') {
          return;
        }

        const expression = node.expression;
        const isNode = Boolean(expression)
          && typeof expression === 'object'
          && typeof expression.type === 'string';

        if(!isNode || visitedExpressions.has(expression)) {
          return;
        }

        visitedExpressions.add(expression);

        const tsNode = parserServices.esTreeNodeToTSNodeMap.get(expression);

        if(!tsNode) {
          return;
        }

        const type = checker.getTypeAtLocation(tsNode);

        if(!hasNullishType(type)) {
          return;
        }

        context.report({
          messageId: 'nullishUiExpression',
          node,
        });
      },
    };
    return visitors;
  },
  meta: {
    docs: {
      description: 'Disallow nullable expressions in rendered Svelte text interpolation.',
    },
    messages: {
      nullishUiExpression: 'UI expression can be null or undefined. Provide a non-null fallback before rendering.',
    },
    schema: [],
    type: 'problem',
  },
};
