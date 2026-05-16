const SELECTORS = {
    login: {
        usernameInput: '#username',
        passwordInput: '#password',
        submitButton: 'button[type="submit"]',
    },
    board: {
        // Clicks the project link via text (e.g., "Web Application")
        projectLink: (name) => `button:has-text("${name}"), h1:has-text("${name}"), h2:has-text("${name}")`,
        // Targets the main column headers
        columnHeader: (name) => `h2:has-text("${name}")`,
        // Targets individual task cards by text title
        taskCard: (name) => `h3:has-text("${name}")`,
    },
};

module.exports = { SELECTORS };