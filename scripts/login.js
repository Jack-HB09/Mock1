class CredentialValidator {
    // confirmPassword is optional: pass it only for registration.
    constructor(email, password, confirmPassword = null) {
        this.email = email || "";
        this.password = password || "";
        this.confirmPassword = confirmPassword;
    }

    // --- Email Checks ---
    hasEmail() {
        return this.email.trim().length > 0;
    }

    hasAtSymbol() {
        return this.email.includes("@");
    }

    hasNoSpacesOrExtraAt() {
        return /^[^\s@]+@[^\s@]+$/.test(this.email);
    }

    hasValidDomain() {
        return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(this.email);
    }

    // --- Password Checks ---
    hasPassword() {
        return this.password.length > 0;
    }

    hasMinLength() {
        return this.password.length >= 8;
    }

    hasLowercase() {
        return /[a-z]/.test(this.password);
    }

    hasUppercase() {
        return /[A-Z]/.test(this.password);
    }

    hasNumber() {
        return /\d/.test(this.password);
    }

    hasSpecialChar() {
        return /[#@$!%*?&]/.test(this.password);
    }

    // --- Register-only Check ---
    passwordsMatch() {
        return this.password === (this.confirmPassword || "");
    }

    // --- Master Method ---
    validateAll() {
        const failedChecks = [];

        const checks = [
            { name: "hasEmail", passed: this.hasEmail() },
            { name: "hasAtSymbol", passed: this.hasAtSymbol() },
            { name: "hasNoSpacesOrExtraAt", passed: this.hasNoSpacesOrExtraAt() },
            { name: "hasValidDomain", passed: this.hasValidDomain() },
            { name: "hasPassword", passed: this.hasPassword() },
            { name: "hasMinLength", passed: this.hasMinLength() },
            { name: "hasLowercase", passed: this.hasLowercase() },
            { name: "hasUppercase", passed: this.hasUppercase() },
            { name: "hasNumber", passed: this.hasNumber() },
            { name: "hasSpecialChar", passed: this.hasSpecialChar() },
        ];

        // Only check the confirm field when registering.
        if (this.confirmPassword !== null) {
            checks.push({ name: "passwordsMatch", passed: this.passwordsMatch() });
        }

        for (const item of checks) {
            if (!item.passed) {
                failedChecks.push({ [item.name]: false });
            }
        }

        return failedChecks;
    }
}

// --- Login ---

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!loginForm.checkValidity()) {
            loginForm.reportValidity();
            return;
        }

        const payload = Object.fromEntries(new FormData(loginForm));
        const { username, password, email } = payload;
        if (username === email) {
            return
        }

        const validator = new CredentialValidator(email, password);
        const results = validator.validateAll();

        for (const failure of results) {
            console.log(failure);
        }
        if (results.length > 0) {
            return;
        }

        const response = await fetch("/php/login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const data = await response.json();
    });
}

// --- Forgot Password ---

const forgotPasswordLink = document.getElementById("forgot-password-link");

if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener("click", (event) => {
        // href="#" is a placeholder; stop the page jumping to the top.
        event.preventDefault();
        console.log("Forgot password clicked");
        // TODO: show the forgot password flow here.
    });
}

// --- Register ---

const registerForm = document.getElementById("register-form");

if (registerForm) {
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirm-password");

    // Live feedback so the browser flags a mismatch before submit.
    const syncConfirmValidity = () => {
        confirmInput.setCustomValidity(
            confirmInput.value === passwordInput.value ? "" : "Passwords do not match."
        );
    };
    passwordInput.addEventListener("input", syncConfirmValidity);
    confirmInput.addEventListener("input", syncConfirmValidity);

    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        syncConfirmValidity();

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        const payload = Object.fromEntries(new FormData(registerForm));
        const { username, password, email, confirmPassword } = payload;
        if (username === email) {
            return
        }

        const validator = new CredentialValidator(email, password, confirmPassword);
        const results = validator.validateAll();

        for (const failure of results) {
            console.log(failure);
        }
        if (results.length > 0) {
            return;
        }

        // Don't send the confirm field to the server.
        delete payload.confirmPassword;

        const response = await fetch("/php/register.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const data = await response.json();
    });
}

// --- Show / Hide Password ---

document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    const input = document.getElementById(button.dataset.togglePassword);
    if (!input) return;

    const [eyeIcon, eyeOffIcon] = button.querySelectorAll("svg");

    button.addEventListener("click", () => {
        const show = input.type === "password";

        input.type = show ? "text" : "password";
        eyeIcon.setAttribute("display", show ? "none" : "inline");
        eyeOffIcon.setAttribute("display", show ? "inline" : "none");
        button.setAttribute("aria-pressed", String(show));
        button.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
});