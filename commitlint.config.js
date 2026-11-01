export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'chore',
        'ci',
        'build',
        'revert',
      ],
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    // Disabled — capitalizing the first word is normal English; the
    // type/scope/length rules already enforce conventional-commit structure.
    'subject-case': [0],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 200],
    'body-leading-blank': [1, 'always'],
    'body-max-line-length': [2, 'always', 200],
    'footer-leading-blank': [1, 'always'],
    'footer-max-line-length': [2, 'always', 200],
  },
};
