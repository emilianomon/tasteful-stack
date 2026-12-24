import ts from 'typescript';

const NULLISH_FLAGS = ts.TypeFlags.Null | ts.TypeFlags.Undefined | ts.TypeFlags.Void;
const BROAD_FLAGS = ts.TypeFlags.Any | ts.TypeFlags.Unknown;

function hasNullishType(type) {
  if((type.flags & NULLISH_FLAGS) !== 0) {
    return true;
  }

  if(type.isUnion()) {
    return type.types.some(hasNullishType);
  }

  return false;
}

function isNode(node) {
  return Boolean(node) && typeof node === 'object' && typeof node.type === 'string';
}

function checkExpression(context, checker, parserServices, reportNode, expressionNode) {
  if(!isNode(expressionNode)) {
    return;
  }

  const tsNode = parserServices.esTreeNodeToTSNodeMap.get(expressionNode);

  if(!tsNode) {
    return;
  }

  const expressionType = checker.getTypeAtLocation(tsNode);

  if(!hasNullishType(expressionType)) {
    return;
  }

  context.report({
    messageId: 'nullishUiExpression',
    node: reportNode ?? expressionNode,
  });
}

function shouldSkipByContextualType(checker, parserServices, expressionNode) {
  const tsNode = parserServices.esTreeNodeToTSNodeMap.get(expressionNode);

  if(!tsNode) {
    return false;
  }

  const contextualType = checker.getContextualType(tsNode);

  if(!contextualType) {
    return false;
  }

  if((contextualType.flags & BROAD_FLAGS) !== 0) {
    return true;
  }

  return hasNullishType(contextualType);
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

    function check(reportNode, expressionNode, options = {}) {
      if(!isNode(expressionNode)) {
        return;
      }

      if(visitedExpressions.has(expressionNode)) {
        return;
      }

      visitedExpressions.add(expressionNode);

      if(options.allowNullishWhenContextAcceptsIt) {
        if(shouldSkipByContextualType(checker, parserServices, expressionNode)) {
          return;
        }
      }

      checkExpression(context, checker, parserServices, reportNode, expressionNode);
    }

    return {
      SvelteMustacheTag(node) {
        if(node.parent?.type === 'SvelteAttribute') {
          return;
        }

        check(node, node.expression);
      },
    };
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
