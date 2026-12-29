const userModel = require("../models/user.model")

const SIGNUP_COINS = 30
const DAILY_BONUS = 10
const BONUS_CAP = 50 // the free bonus never takes a balance above this
const COSTS = { report: 10, resume: 5 }

// days are counted in UTC
const getToday = () => new Date().toISOString().slice(0, 10)

/**
 * @description add the daily bonus on the first request of a new day and return the user.
 * Accounts created before coins existed get the signup coins instead.
 */
async function syncCoins(userId) {
    // one atomic update, so parallel requests cannot add the bonus twice
    await userModel.updateOne(
        { _id: userId, lastBonusDay: { $ne: getToday() } },
        [ {
            $set: {
                coins: {
                    $cond: [
                        { $eq: [ { $type: "$coins" }, "missing" ] },
                        SIGNUP_COINS,
                        // $max keeps a balance that is already above the cap
                        { $max: [ "$coins", { $min: [ { $add: [ "$coins", DAILY_BONUS ] }, BONUS_CAP ] } ] }
                    ]
                },
                lastBonusDay: getToday()
            }
        } ],
        { updatePipeline: true }
    )

    return userModel.findById(userId)
}

/**
 * @description take coins from the user. Returns false if the balance is too low.
 */
async function spendCoins(userId, amount) {
    await syncCoins(userId)

    // check and deduct in one step, so parallel requests cannot overspend
    const result = await userModel.updateOne(
        { _id: userId, coins: { $gte: amount } },
        { $inc: { coins: -amount } }
    )

    return result.modifiedCount === 1
}

async function refundCoins(userId, amount) {
    await userModel.updateOne({ _id: userId }, { $inc: { coins: amount } })
}

const notEnoughCoins = (amount) => ({
    message: `You need ${amount} coins for this. You get ${DAILY_BONUS} free coins every day.`
})

module.exports = { SIGNUP_COINS, COSTS, getToday, syncCoins, spendCoins, refundCoins, notEnoughCoins }
