import { join } from 'path';

export const config = {
    runner: 'local',

    // Diretório dos testes
    specs: [
        './test/specs/**/*.js'
    ],

    maxInstances: 1,

    capabilities: [
    /*     {
            platformName: 'Android',
            browserName: 'Chrome',
            'appium:deviceName': 'RQCYS02563Y',
            'appium:automationName': 'UiAutomator2',
            'appium:chromeOptions': {
                androidPackage: 'com.chrome.canary'
            },
            'appium:chromedriverExecutable': './drivers/chromedriver.exe'
        }, */

        {
            "platformName": "Android",
            "appium:automationName": "UIAutomator2",
            "appium:udid": "RQCY502S63Y",
            "appium:platformVersion": "16.0",
            "appium:app": "C:\\Users\\felip\\OneDrive\\Desktop\\app\\app-wdio.apk"
        }

    ],

    logLevel: 'info',

    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3,

    services: [
        ['appium', {
            command: 'appium',
            args: {
                // define a porta caso queira fixa, ou deixa o padrão
                // port: 4723
            }
        }]
    ],

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    //
    // Hooks
    //
    onPrepare: function (config, capabilities) {
    console.log('Capabilities at start:', JSON.stringify(capabilities, null, 2));
    console.log('Iniciando testes no Android + Chrome Canary');
},


    afterTest: function (test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            console.log(`O teste "${test.title}" falhou.`);
        }
    }
};
