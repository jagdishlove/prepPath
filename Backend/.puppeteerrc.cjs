const { join } = require("path")

/**
 * On Render, keep Chrome inside the project so it is included in the deployed app.
 * Elsewhere, use Puppeteer's default location.
 */
module.exports = process.env.RENDER
    ? { cacheDirectory: join(__dirname, ".cache", "puppeteer") }
    : {}
