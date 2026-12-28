import { MotionConfig } from "motion/react"
import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { SnackbarProvider } from "./components/snackbar/snackbar.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"

function App() {

  return (
    <MotionConfig reducedMotion="user">
    <SnackbarProvider>
      <AuthProvider>
        <InterviewProvider>
          <RouterProvider router={router} />
        </InterviewProvider>
      </AuthProvider>
    </SnackbarProvider>
    </MotionConfig>
  )
}

export default App
