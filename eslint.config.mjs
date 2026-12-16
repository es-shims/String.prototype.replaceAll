import ljharb from '@ljharb/eslint-config/flat';
import latest from '@ljharb/eslint-config/flat/node/latest';

export default [
	...ljharb,
	{
		rules: {
			'array-bracket-newline': 'off',
			eqeqeq: [
				'error',
				'always',
				{ null: 'ignore' },
			],
			'id-length': 'warn',
			'new-cap': [
				'error', {
					capIsNewExceptions: [
						'Call',
						'Get',
						'GetIntrinsic',
						'GetMethod',
						'GetSubstitution',
						'IsCallable',
						'IsRegExp',
						'RequireObjectCoercible',
						'StringIndexOf',
						'ToString',
						'Type',
					],
				},
			],
		},
	},
	...latest.map((x) => ({
		files: ['README.md/**'],
		...x,
	})),
];
