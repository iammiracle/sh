import Image from 'next/image'
import Link from 'next/link'

// Logo and name go back to the marketing site, where the journey starts.
const homeUrl = process.env.NEXT_PUBLIC_MARKETING_URL || "/"

const AuthHeader = () => {
  return (
    <header className="auth__header flex items-center mb-16">
      <Link href={homeUrl}>
        <Image
          src="/logo.png"
          alt="Sell Hustle Logo"
          height={40}
          width={40}
          style={{ objectFit: "contain" }}
        />
      </Link>

      <Link href={homeUrl}>
        <span className="ml-2 font-medium text-md text-primary-blue_dark_1">
          SellHustle
        </span>
      </Link>
    </header>
  )
}

export default AuthHeader
