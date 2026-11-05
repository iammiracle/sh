import Image from 'next/image'
import Link from 'next/link'

const AuthHeader = () => {
  return (
    <header className="auth__header flex items-center mb-16">
      <Link href="/">
        <Image
          src="/logo.png"
          alt="Sell Hustle Logo"
          height={40}
          width={40}
          style={{ objectFit: "contain" }}
        />
      </Link>

      <Link href="/">
        <span className="ml-2 font-medium text-md text-primary-blue_dark_1">
          SellHustle
        </span>
      </Link>
    </header>
  )
}

export default AuthHeader
