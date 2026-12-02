const translations = require('../../lib/util/translations');
const path = require('path');

describe('Util/Translations', function () {
    describe('getIntlIds', function() {
        let context;

        beforeEach(function () {
            context = {
                id: 'id-missing',
                settings: {
                    localeFiles:[ 'tests/mocks/en-US.json', 'tests/mocks/de-DE.json' ]
                }
            }
        });

        const expectedKeys = {
            'en-US': ['in_a_example', 'in_a_another_example', 'in_b_example', 'in_b_another_example', 'only_en_example'],
            'de-DE': ['in_a_example', 'in_a_another_example', 'in_b_example', 'in_b_another_example']
        };

        it('returns translation keys by locale', function () {
            const keys = translations.getIntlIds(context);
            expect(keys).toEqual(expectedKeys);
        });

        it('returns all the translation keys with project root', function () {
            context.settings.projectRoot = path.join(__dirname, '..', '..');
            const keys = translations.getIntlIds(context);
            expect(keys).toEqual(expectedKeys);
        });

        it('throws exception if localeFiles are not provided', function () {
            context = {
                id: 'id-missing',
                settings: {}
            };
            expect(() => { translations.getIntlIds(context); }).toThrow();
        });
    });
});

