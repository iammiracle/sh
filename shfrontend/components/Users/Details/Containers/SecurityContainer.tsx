import Message from '@/components/Common/Message'
import { handleLogout } from '@/hooks/common/logout'
import { useUpdatePassword } from '@/hooks/users/pass'
import React, { useState } from 'react'
import Security from '../User/Security'

const SecurityContainer = () => {
  const [{ confirmPassword, currentPassword, password }, setPass] = useState<{
    password: string
    confirmPassword: string
    currentPassword: string
  }>({
    confirmPassword: '',
    currentPassword: '',
    password: ''
  })

  // Handle update
  const handleUpdate = (fieldName: string, value: string) => {
    setPass((prev) => ({ ...prev, [fieldName]: value }))
  }

  //   Handle save
  const { handleUpdatePasswordFunc, loading } = useUpdatePassword()
  const handleSave = async () => {
    if (password !== confirmPassword) {
      return Message.error('Passwords should match.')
    }
    if (password.length < 8) {
      return Message.error('Password should be atleast 8 characters long.')
    }

    const success = await handleUpdatePasswordFunc(currentPassword, password)
    if (success) {
      handleLogout()
    }
  }

  return (
    <Security
      handleUpdateField={handleUpdate}
      handleSave={handleSave}
      loading={loading}
      confirmPassword={confirmPassword}
      currentPassword={currentPassword}
      password={password}
    />
  )
}

export default SecurityContainer
