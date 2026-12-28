const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateEmail = (email) => {
    if (!email.trim()) return "Email is required."
    if (!EMAIL_PATTERN.test(email.trim())) return "Please enter a valid email address."
    return ""
}

const onlyErrors = (errors) => Object.fromEntries(Object.entries(errors).filter(([ , message ]) => message))

export const validateLogin = ({ email, password }) => onlyErrors({
    email: validateEmail(email),
    password: password ? "" : "Password is required."
})

export const validateRegister = ({ username, email, password }) => {
    const name = username.trim()

    return onlyErrors({
        username: !name ? "Username is required." : name.length < 3 || name.length > 30 ? "Username must be 3 to 30 characters." : "",
        email: validateEmail(email),
        password: !password ? "Password is required." : password.length < 6 || new TextEncoder().encode(password).length > 72 ? "Password must be 6 to 72 characters." : ""
    })
}
