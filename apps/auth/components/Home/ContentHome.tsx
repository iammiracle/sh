import Image from 'next/image'
import React, { useState } from 'react'
import GooglePlayLogo from '../../public/google-play-2.png'
import AppleLogo from '../../public/apple-logo.png'
import Link from 'next/link'

function ContentHome() {
    const [search, set_search] = useState('http://shop.sellhustle.com')
    return (
        <div className='flex flex-col justify-center items-center lg:pr-12   lg:pt-32 pt-8'>
            <div className='lg:space-y-10 space-y-5 lg:pl-12 md:pl-8'>
                <div className='uppercase font-semibold text-primary-blue_dark_2 '>
                    {/* Pay one-time small fee, use lifetime */}
                    Build, grow and manage your hustle
                </div>
                <div className='font-bold lg:text-5xl text-3xl text-black space-y-2 lg:space-y-4'>
                    {/* <div>Build Online Store</div>
                    <div>Without Code.</div> */}

                    <div>Grow your hustle</div>
                    <div>with Sellhustle.</div>
                </div>
                <div>
                    <div className='font-medium font-sans text-sm lg:w-96 leading-relaxed'>Sellhustle is an easy to use eCommerce platform for any hustle who wants to sell online</div>

                </div>
                <div className='border rounded-2xl bg-primary-blue_light_6   md:flex lg:flex items-center justify-around  '>
                    <div className='lg:p-4 lg:px-1 md:px-1 pl-4 py-2 '>
                        <div className='font-sans font-medium lg:font-bold md:font-bold  text-xs py-1 '>Your hustling website URL</div>
                        <form className=''>
                            <div className=' text-black'>
                                <input size={24} onChange={(e: any) => { set_search(e.target.value) }} className='bg-primary-blue_light_6 outline-none font-semibold ' value={search} />
                            </div>

                        </form>
                    </div>

                    <Link href="/register">
                        <a>
                            <div className='button hidden lg:flex md:flex  text-primary-blue_dark_2 font-medium bg-white hover:bg-gray-50  hover:cursor-pointer border border-primary-blue_dark_2 rounded-xl py-2 px-5 text-center'>
                                Start Selling
                            </div>
                        </a>
                    </Link>
                </div>
                <div>
                    <Link href="/register">
                        <a>
                            <div className='block lg:hidden md:hidden button  text-primary-blue_dark_2 font-medium bg-white hover:bg-gray-50  hover:cursor-pointer border border-primary-blue_dark_2 rounded-xl py-3 w-full text-center'>
                                Start Selling
                            </div>
                        </a>
                    </Link>
                </div>

                <div className=' text-black font-semibold font-sans '>
                    {/* Available . Enjoy complete freedom */}
                    <div className='flex lg:space-x-6 space-x-1 '>
                        <div className='flex button border hover:cursor-pointer lg:space-x-2 space-x-1 rounded-lg p-2 items-center hover:bg-gray-50'>
                            <Image height={15} width={15} className='bg-white' src={AppleLogo} />

                            <div className=''>Get on iPhone</div>
                            {/* <div className='flex xs:hidden pr-8'>Iphone</div> */}

                        </div>
                        <div className='flex button border hover:cursor-pointer slg:space-x-2 space-x-1 rounded-lg p-2 hover:bg-gray-50 '>
                            <div className='pt-0.5'>
                                <Image height={15} width={15} className='bg-white' src={GooglePlayLogo} />

                            </div>
                            <div className=''>Get on Android</div>
                            {/* <div className='flex xs:hidden pr-4'>Android</div> */}
                        </div>
                    </div>
                </div>
            </div >
        </div >
    )
}

export default ContentHome