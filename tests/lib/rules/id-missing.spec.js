const rule = require('../../../lib/rules/id-missing');
const RuleTester = require('eslint').RuleTester;
const defaultSettings = require('../../../lib');

const parserOptions = {
  ecmaVersion: 6,
  sourceType: 'module',
  ecmaFeatures: {
    jsx: true
  }
};

const defaultLocales = defaultSettings.configs.recommended.settings;

const settings = {
  localeFiles: ['tests/mocks/en-US.json', 'tests/mocks/de-DE.json']
};

const ruleTester = new RuleTester({ parserOptions });
ruleTester.run('id-missing', rule, {

  valid: [
    {
      code: "<FormattedMessage id='in_a_default_example' />",
      settings: defaultLocales
    },
    {
      code: "<FormattedMessage id='in_a_example' />",
      settings
    },
    {
      code: "<FormattedMessage id='in_b_example' />",
      settings
    },
    {
      code: '<FormattedMessage id={`in_a_${bogus}`} />',
      settings
    },
    {
      code: '<FormattedMessage id={`in_b_${bogus}`} />',
      settings
    },
    {
      code: "formatMessage({ id: 'in_a_example' })",
      settings
    },
    {
      code: "formatMessage({ id: 'in_b_example' })",
      settings
    },
    {
      code: 'formatMessage({ id: `in_a_${bogus}` })',
      settings
    },
    {
      code: 'formatMessage({ id: `in_b_${bogus}` })',
      settings
    },
    {
      code: "defineMessage({ id: 'in_a_example' })",
      settings
    },
    {
      code: "defineMessage({ id: 'in_b_example' })",
      settings
    },
    {
      code: 'defineMessage({ id: `in_a_${bogus}` })',
      settings
    },
    {
      code: 'defineMessage({ id: `in_b_${bogus}` })',
      settings
    },
    {
      code: "defineMessages({ msg1: { id: `in_a_${bogus}` }, msg2: { id: 'in_b_example' }})",
      settings
    },
    {
      code: 'function foo({ id }) { return `Hello ${ id }.`; }\nmodule.exports = { foo };',
      settings
    },
    {
      code: 'export function foo({ id }) { return `Hello ${ id }.`; }',
      settings
    },
    {
      code: 'function foo({ id }) { return `Hello ${ id }.`; }\nexport { foo };',
      settings
    }
  ],

  invalid: [
    {
      code: "formatMessage({ id: 'only_en_example' })",
      settings,
      errors: ['Missing id: only_en_example in de-DE']
    },
    {
      code: 'formatMessage({ id: `only_en_${bogus}` })',
      settings,
      errors: ['Missing id pattern: only_en_* in de-DE']
    },
    {
      code: "<FormattedMessage id='in_a_missing_default_example' />",
      settings: defaultLocales,
      errors: ['Missing id: in_a_missing_default_example in en-US']
    },
    {
      code: "<FormattedMessage id='in_a_missing_example' />",
      settings,
      errors: ['Missing id: in_a_missing_example in en-US, de-DE']
    },
    {
      code: "<FormattedMessage id='bad_missing_example' />",
      settings,
      errors: ['Missing id: bad_missing_example in en-US, de-DE']
    },
    {
      code: '<FormattedMessage id={`in_b_${bogus}_missing`} />',
      settings,
      errors: ['Missing id pattern: in_b_*_missing in en-US, de-DE']
    },
    {
      code: "formatMessage({ id: 'in_a_missing_example' })",
      settings,
      errors: ['Missing id: in_a_missing_example in en-US, de-DE']
    },
    {
      code: "formatMessage({ id: 'bad_missing_example' })",
      settings,
      errors: ['Missing id: bad_missing_example in en-US, de-DE']
    },
    {
      code: 'formatMessage({ id: `in_b_${bogus}_missing` })',
      settings,
      errors: ['Missing id pattern: in_b_*_missing in en-US, de-DE']
    },
    {
      code: "intl.formatMessage({ id: 'in_a_missing_example' })",
      settings,
      errors: ['Missing id: in_a_missing_example in en-US, de-DE']
    },
    {
      code: "intl.formatMessage({ id: 'bad_missing_example' })",
      settings,
      errors: ['Missing id: bad_missing_example in en-US, de-DE']
    },
    {
      code: 'intl.formatMessage({ id: `in_b_${bogus}_missing` })',
      settings,
      errors: ['Missing id pattern: in_b_*_missing in en-US, de-DE']
    },
    {
      code: "defineMessage({ id: 'in_a_missing_example' })",
      settings,
      errors: ['Missing id: in_a_missing_example in en-US, de-DE']
    },
    {
      code: "defineMessage({ id: 'bad_missing_example' })",
      settings,
      errors: ['Missing id: bad_missing_example in en-US, de-DE']
    },
    {
      code: 'defineMessage({ id: `in_b_${bogus}_missing` })',
      settings,
      errors: ['Missing id pattern: in_b_*_missing in en-US, de-DE']
    },
    {
      code: "defineMessages({ msg1: { id: `in_a_${bogus}_missing` }, msg2: { id: 'bad_missing_example' }})",
      settings,
      errors: ['Missing id pattern: in_a_*_missing in en-US, de-DE', 'Missing id: bad_missing_example in en-US, de-DE']
    }
  ]
});
