module.exports = {
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '\\.svg(?:\\?react)?$': '<rootDir>/test/svg.js',
    '^.+.(less|png|jpg|jpeg|ttf|woff|woff2)$': 'jest-transform-stub'
  },
  setupFilesAfterEnv: ['<rootDir>/test/jest-setup.js']
};
