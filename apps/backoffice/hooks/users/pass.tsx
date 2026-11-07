import Message from '@/components/Common/Message'
import { useUpdatepasswordMutation } from '@/graphql/generated/schema'
import { useEffect } from 'react'

export const useUpdatePassword = () => {
  const [updatePass, { loading }] = useUpdatepasswordMutation({
    onError: (error) => {
      Message.error(error.message)
    },
    context: { clientName: 'public' }
  })

  /**
   * Loading state
   */
  useEffect(() => {
    if (loading) {
      Message.loading('Changing your password, just a sec!', 'changePassLoader')
    } else {
      Message.destroy('changePassLoader')
    }
  }, [loading])

  const handleUpdatePasswordFunc = async (
    currentPassword: string,
    newPassword: string
  ): Promise<boolean> => {
    const { data } = await updatePass({
      variables: {
        currentPassword,
        newPassword
      }
    })

    if (data?.changePassword?.ok) {
      return true
    }

    if (data?.changePassword?.errors) {
      Message.error(data.changePassword.errors[0]?.messages as string)
    }

    return false
  }
  return { loading, handleUpdatePasswordFunc }
}
