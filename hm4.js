// 1
const testResults = [
    { id: 1, name: 'Login Test', status: 'passed', time: 120 },
    { id: 2, name: 'Payment Test', status: 'failed', time: 300 },
    { id: 3, name: 'Profile Test', status: 'passed', time: 90 },
    { id: 4, name: 'Cart Test', status: 'skipped', time: 10 }
];

const failedTests = testResults.filter(test => test.status === 'failed');

const passedTestIds = testResults
    .filter(test => test.status === 'passed' )
    .map(test => test.id)

const totalExecutionTime = testResults.reduce((total, test) => {
    return total + test.time;
}, 0);


console.log(failedTests);
console.log(passedTestIds);
console.log(totalExecutionTime);

// 2
const apiResponse = {
    statusCode: 200,
    data: {
        user: {
            username: "qa_ninja",
            role: "admin",
            contacts: {
                email: "admin@test.com",
                phone: "+123456789"
            }
        }
    }
};

const {statusCode, data : {user : {username, role, contacts : {email, phone}}}} = apiResponse;
console.log(username, role, email);

// 3
const defaultSettings = { headless: true, timeout: 30000, retries: 1 };
const specificTestOverrides = { timeout: 60000, viewport: { width: 1920, height: 1080 } };

const finalConfig = {...defaultSettings, ...specificTestOverrides};
console.log(finalConfig);

//4
const logLocators = (...locators) => {
    console.log(`Готовы к работе: ${locators.length} локаторов. Список: [${locators.join(", ")}]`);
}

logLocators('.btn-login', '#password', '[name="submit"]');

//5
const bugReport = { id: 104, title: 'Button crash', severity: 'High', status: 'Open' };
const {id, ...bugDetails} = bugReport;
console.log(id, bugDetails);