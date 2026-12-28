const multer = require("multer")


const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== "application/pdf") {
            const error = new Error("Only PDF resumes are supported.")
            error.field = "resume"
            return cb(error)
        }
        cb(null, true)
    }
})


/**
 * @description accept a single resume file and reply with a readable JSON error if it is invalid.
 */
function uploadResume(req, res, next) {
    upload.single("resume")(req, res, (error) => {
        if (!error) {
            return next()
        }

        const message = error.code === "LIMIT_FILE_SIZE"
            ? "Resume must be 5MB or smaller."
            : error.message

        res.status(400).json({ message, errors: { resume: message } })
    })
}


module.exports = uploadResume
