// Every package of the family: the site takes its page from the readme of its repository.
export const owner = 'EugeneErg';

export const groups = [
  {
    title: 'Core',
    packages: [
      { slug: 'assert', repo: 'Assert', name: 'eugene-erg/assert', summary: 'Composable validation rules with references between fields and structured violations.' },
    ],
  },
];

export const packages = groups.flatMap((group) => group.packages);
