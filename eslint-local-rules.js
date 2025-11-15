/**
 * Custom ESLint rule: no-raw-hex-colors
 * Prevents the use of raw HEX color values in source code
 * All colors should come from design tokens
 */

module.exports = {
  'no-raw-hex-colors': {
    meta: {
      type: 'problem',
      docs: {
        description: 'Disallow raw HEX color values. Use design tokens instead.',
        category: 'Best Practices',
        recommended: true,
      },
      messages: {
        avoidRawHex:
          'Avoid raw HEX colors ({{ hex }}). Use design tokens from brand/tokens.json instead.',
      },
      schema: [],
    },
    create(context) {
      // Regex to match HEX colors (#RGB, #RRGGBB, #RGBA, #RRGGBBAA)
      const hexColorRegex = /#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{8})\b/g;

      // Files to exclude (e.g., config files, test files)
      const excludePatterns = [
        /tailwind\.config/,
        /tokens\.json/,
        /\.test\./,
        /\.spec\./,
        /test/,
        /\.stories\./,
        /storybook/,
      ];

      const filename = context.getFilename();

      // Skip excluded files
      if (excludePatterns.some((pattern) => pattern.test(filename))) {
        return {};
      }

      return {
        Literal(node) {
          // Check string and template literals
          if (typeof node.value === 'string') {
            const matches = node.value.match(hexColorRegex);
            if (matches) {
              matches.forEach((hex) => {
                context.report({
                  node,
                  messageId: 'avoidRawHex',
                  data: { hex },
                });
              });
            }
          }
        },
        TemplateElement(node) {
          // Check template strings
          const matches = node.value.raw.match(hexColorRegex);
          if (matches) {
            matches.forEach((hex) => {
              context.report({
                node,
                messageId: 'avoidRawHex',
                data: { hex },
              });
            });
          }
        },
      };
    },
  },
};

