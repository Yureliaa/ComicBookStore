# Use of AI in development

## Tool
Claude (Anthropic) was used as a coding assistant in the development of the
Order Management part.

## How AI was used
- Suggested the component structure for the order views, the `useOrders` hook and the total calculation.
- Generated a first draft of the unit tests for `calculateTotal`.
- Helped to find and fix errors.

## How the output was verified
- Ran all order features manually in the browser (create order, status change, details, validation, narrow window).
- Ran the unit tests with `npm test`.
