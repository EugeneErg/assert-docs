// Every package of the family: the site takes its page from the readme of its repository.
export const owner = 'EugeneErg';

export const groups = [
  {
    title: 'Core',
    packages: [
      { slug: 'assert', repo: 'Assert', name: 'eugene-erg/assert', summary: 'Composable validation rules with references between fields and structured violations.' },
    ],
  },
  {
    title: 'Integrations',
    packages: [
      { slug: 'icu-i18n-translator', repo: 'assert-icu-i18n-translator', name: 'eugene-erg/assert-icu-i18n-translator', summary: 'Messages in any language, machine-translated with eugene-erg/icu-i18n-translator.' },
      { slug: 'open-api', repo: 'assert-open-api', name: 'eugene-erg/assert-open-api', summary: 'Rules as OpenAPI schemas of eugene-erg/open-api: write the validation, get the documentation.' },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);
