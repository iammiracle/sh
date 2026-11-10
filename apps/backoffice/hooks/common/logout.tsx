 //    LOGOUT
 export const handleLogout = () => {
    localStorage.clear()
    location.href = (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
  }