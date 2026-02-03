module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [
            2,
            'always',
            [
                'feat',     // New feature
                'fix',      // Bug fix
                'docs',     // Documentation
                'style',    // Formatting
                'refactor', // Code restructuring
                'test',     // Adding tests
                'chore',    // Maintenance
                'perf',     // Performance
                'ci',       // CI/CD changes
                'build',    // Build system
                'revert',   // Revert commit
            ],
        ],
    },
};