import { message } from 'antd'

interface MessageProps {
  value: string
  type: 'SUCCESS' | 'ERROR' | 'LOADING'
  key?: string
}

const Message = ({ value, type, key }: MessageProps) => {
  if (type === 'ERROR') {
    return message.error({
      content: value,
      className: 'message'
    })
  }
  if (type === 'SUCCESS') {
    return message.success({
      content: value,
      className: 'message'
    })
  }
  if (type === 'LOADING') {
    return message.loading({
      content: value,
      className: 'message',
      duration: 0,
      type: 'loading',
      key
    })
  }
}
const destroy = (key: string) => {
  message.destroy(key)
}

const success = (value: string) => {
  return message.success({
    content: value,
    className: 'message'
  })
}

const warn = (value: string) => {
  return message.warning({
    content: value,
    className: 'message'
  })
}
const error = (value: string, options?: { duration: number }) => {
  return message.error({
    content: value,
    className: 'message',
    duration: options?.duration
  })
}

const loading = (value: string, key: string) => {
  return message.loading({
    content: value,
    className: 'message',
    duration: 0,
    type: 'loading',
    key
  })
}

Message.destroy = destroy
Message.success = success
Message.loading = loading
Message.error = error
Message.warn = warn

export default Message
