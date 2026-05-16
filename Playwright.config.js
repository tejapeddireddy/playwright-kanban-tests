// const { defineConfig, devices } = require('@playwright/test');
// const { CONFIG } = require('./constants/config.js');
//
// module.exports = defineConfig({
//     testDir: './tests',
//     timeout: CONFIG.timeout * 3,   //30s per test
//     retries: CONFIG.retries,
//     reporter: [['list'], ['html', { open: 'never' }]],
//     use: {
//         baseURL: CONFIG.baseURL,
//         headless: true,
//         screenshot: 'only-on-failure',
//         video: 'retain-on-failure',
//     },
//     projects:[
//         {
//             name: 'chromium',
//             use: { ...devices['Desktop Chrome'] },
//         },
//     ],
// });

const { defineConfig, devices } = require('@playwright/test');
const { CONFIG } = require('./constants/config.js');

module.exports = defineConfig({
    testDir: '.',
    testIgnore: ['**/node_modules/**', '**/pages/**', '**/constants/**'],
    timeout: CONFIG.timeout * 3,   // 30s per test
    retries: CONFIG.retries,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL: CONFIG.baseURL,
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    projects:[
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});