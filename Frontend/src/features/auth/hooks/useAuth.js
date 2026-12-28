import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";
import { useSnackbar } from "../../../components/snackbar/snackbar.context.jsx";
import { getErrorMessage } from "../../interview/services/getErrorMessage.js";



export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context
    const showSnackbar = useSnackbar()


    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            showSnackbar(`Welcome back, ${data.user.username}.`, "success")
        } catch (err) {
            showSnackbar(await getErrorMessage(err, "Could not sign you in."))
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            showSnackbar("Your account has been created.", "success")
        } catch (err) {
            showSnackbar(await getErrorMessage(err, "Could not create your account."))
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
            showSnackbar("You have been logged out.", "success")
            return true
        } catch (err) {
            showSnackbar(await getErrorMessage(err, "Could not log you out."))
            return false
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const getAndSetUser = async () => {
            try {

                const data = await getMe()
                setUser(data.user)
            } catch (err) {
                // 401 only means nobody is signed in yet
                if (err.response?.status !== 401) {
                    showSnackbar(await getErrorMessage(err, "Could not check your session."))
                }
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()

    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}