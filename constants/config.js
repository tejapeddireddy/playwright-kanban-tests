const CONFIG = {
    baseURL: 'https://animated-gingersnap-8cf7f2.netlify.app',
    credentials:{
        username: 'admin',
        password: 'password123',
    },
    timeout: 10_000,
    retries: 1,
    projects: {
        webApp: 'Web Application',
        mobileApp: 'Mobile Application',
    },
    columns: {
        todo: 'To Do',
        inProgress: 'In Progress',
        done: 'Done',
    },
};

module.exports = { CONFIG };
