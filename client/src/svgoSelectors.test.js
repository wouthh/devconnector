/**
 * @jest-environment node
 */
// Guards the dependency overrides: the SVG pipeline (@svgr/webpack, postcss-svgo)
// must evaluate nth-check selectors with the patched nth-check 2.x.
const { optimize } = require('svgo');

it('evaluates :nth-child selectors in svgo', () => {
  const { data } = optimize(
    '<svg xmlns="http://www.w3.org/2000/svg"><g><rect fill="red"/><circle fill="blue"/></g></svg>',
    {
      plugins: [
        {
          name: 'removeAttributesBySelector',
          params: { selector: 'g > :nth-child(2)', attributes: 'fill' },
        },
      ],
    }
  );
  expect(data).toContain('<rect fill="red"/>');
  expect(data).toContain('<circle/>');
});
