const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")
const { SIGNUP_COINS, COSTS, getToday, syncCoins } = require("../services/coins.service")

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// httpOnly: page scripts cannot read the token.
// In production the frontend may be on another domain, which needs SameSite=None over HTTPS.
const COOKIE_OPTIONS = process.env.NODE_ENV === "production"
    ? { httpOnly: true, secure: true, sameSite: "none" }
    : { httpOnly: true }

const asText = (value) => typeof value === "string" ? value : ""

// the only user fields the frontend may see
const publicUser = (user) => ({
    id: user._id,
    username: user.username,
    email: user.email,
    coins: user.coins,
    coinCosts: COSTS
})

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const username = asText(req.body?.username).trim()
    const email = asText(req.body?.email).trim()
    const password = asText(req.body?.password)

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    if (username.length < 3 || username.length > 30) {
        return res.status(400).json({ message: "Username must be 3 to 30 characters." })
    }

    if (!EMAIL_PATTERN.test(email)) {
        return res.status(400).json({ message: "Please enter a valid email address." })
    }

    if (password.length < 6 || Buffer.byteLength(password) > 72) {
        return res.status(400).json({ message: "Password must be 6 to 72 characters." })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { username }, { email } ]
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "Account already exists with this email address or username"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username,
        email,
        password: hash,
        coins: SIGNUP_COINS,
        lastBonusDay: getToday()
    })

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, COOKIE_OPTIONS)


    res.status(201).json({
        message: "User registered successfully",
        user: publicUser(user)
    })

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {

    const email = asText(req.body?.email).trim()
    const password = asText(req.body?.password)

    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        })
    }

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, COOKIE_OPTIONS)
    res.status(200).json({
        message: "User loggedIn successfully.",
        user: publicUser(await syncCoins(user._id))
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        await tokenBlacklistModel.create({ token })
    }

    res.clearCookie("token", COOKIE_OPTIONS)

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    const user = await syncCoins(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully",
        user: publicUser(user)
    })

}



module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}