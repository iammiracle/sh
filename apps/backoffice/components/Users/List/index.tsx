import Message from '@/components/Common/Message'
import { useGetallusersQuery } from '@/graphql/generated/schema'
import React, { useEffect } from 'react'
import UserList from './UserList'

const UserListContainer = () => {
  /**
   * Fetch all users
   */
  const { data, loading } = useGetallusersQuery()
  useEffect(() => {
    if (loading) {
      Message.loading('Fetching users', 'getAllUsersLoader')
    } else {
      Message.destroy('getAllUsersLoader')
    }
  }, [loading])
  console.log(data)
  return (
    <UserList
      users={
        data?.getUsers
          ? data.getUsers.map((user) => ({
              date: '',
              email: user?.email as string,
              firstName: user?.firstName as string,
              lastName: user?.lastName as string,
              fullName: user?.firstName + ' ' + user?.lastName,
              id: user?.id as string,
              verified: user?.phoneVerified as boolean,
              status: 'active',
              phone: user?.phoneNumber as string,
              image: '',
              lastLogin: user?.lastLogin || "unknown"
            }))
          : []
      }
    />
  )
}

export default UserListContainer

// const data = [
//   {
//     id: 23342,
//     fullName: 'Adam Butcher',
//     firstName: 'Adam',
//     lastName: 'Butcher',
//     image: '/product-sm.png',
//     phone: '123-343-1719',
//     email: 'adam@gmail.com',
//     date: 'data',
//     verified: true,
//     status: 'active'
//   },
//   {
//     id: 54432,
//     fullName: 'Dean John',
//     firstName: 'Dean',
//     lastName: 'John',
//     phone: '783-343-1719',
//     email: 'dean@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: false,
//     status: 'suspend'
//   },
//   {
//     id: 24432,
//     fullName: 'Pence Mike',
//     firstName: 'Mike',
//     lastName: 'Pence',
//     phone: '325-343-1719',
//     email: 'pence@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: false,
//     status: 'active'
//   },
//   {
//     id: 64832,
//     fullName: 'Jane Doe',
//     firstName: 'Doe',
//     lastName: 'Jane',
//     phone: '432-343-1719',
//     email: 'jane@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: true,
//     status: 'pending'
//   },
//   {
//     id: 74412,
//     fullName: 'Harry Potter',
//     firstName: 'Potter',
//     lastName: 'Harry',
//     phone: '832-343-1719',
//     email: 'harry@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: false,
//     status: 'pending'
//   },
//   {
//     id: 95412,
//     fullName: 'Ben Spike',
//     firstName: 'Spike',
//     lastName: 'Ben',
//     phone: '632-343-1719',
//     email: 'ben@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: true,
//     status: 'active'
//   },
//   {
//     id: 61412,
//     fullName: 'Angela Frank',
//     firstName: 'Angela',
//     lastName: 'Frank',
//     phone: '254-343-1719',
//     email: 'frank@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: true,
//     status: 'suspend'
//   },
//   {
//     id: 19712,
//     fullName: 'Elon Pete',
//     firstName: 'Pete',
//     lastName: 'Elone',
//     phone: '765-343-1719',
//     email: 'pete@gmail.com',
//     image: '/product-sm.png',
//     date: 'data',
//     verified: true,
//     status: 'pending'
//   }
// ]
