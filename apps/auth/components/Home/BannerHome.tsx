import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import SliderOne from '../../public/slider/one.png'

function BannerHome() {
    return (
        <div className='  '>
            {/* Navbar for Login side */}
            <div className='hidden md:flex lg:flex justify-end  items-center font-semibold text-black pr-12 gap-x-12  '>
                <div className='text-primary-blue_dark_2'>
                    <Link href="/login">
                        <a>
                            Login
                        </a>
                    </Link>
                </div>
                <Link href="/register">
                    <a>
                        <div className=' button  text-primary-blue_dark_2 font-medium bg-white hover:bg-gray-50  hover:cursor-pointer border border-primary-blue_dark_2 rounded-xl py-2 px-5 text-center'>
                            Start Selling
                        </div>
                    </a>
                </Link>
            </div>

            {/* Image data for Right side */}
            <div className='relative '>
                <div className='flex justify-center items-center lg:mt-28  lg:gap-16 gap-8'>
                    <div className='flex flex-col gap-5 pt-0 md:pt-5'>
                        <Image className='rounded-full' height={300} width={170} src='https://picsum.photos/id/870/200/300?grayscale&blur=2' />

                        <div className='lg:w-16 lg:h-16 w-10 h-10 lg:right-6 relative p-3 rounded-full ring-4 ring-white '>
                            <Image
                                layout="fill"
                                objectFit="cover"
                                className="rounded-full "
                                src='https://i.picsum.photos/id/1025/4951/3301.jpg?hmac=_aGh5AtoOChip_iaMo8ZvvytfEojcgqbCH7dzaz-H8Y' />
                        </div>
                    </div>
                    <div className='flex flex-col gap-5 items-center '>
                        <div className='lg:w-16 lg:h-16 w-10 h-10 relative p-3 rounded-full ring-4 ring-white '>
                            <Image
                                layout="fill"
                                objectFit="cover"
                                className="rounded-full "
                                src='https://i.picsum.photos/id/1025/4951/3301.jpg?hmac=_aGh5AtoOChip_iaMo8ZvvytfEojcgqbCH7dzaz-H8Y' />
                        </div>
                        <div className=' '>
                            <Image className='rounded-full' height={300} width={170} src='https://i.picsum.photos/id/1048/5616/3744.jpg?hmac=N5TZKe4gtmf4hU8xRs-zbS4diYiO009Jni7n50609zk' />
                        </div>
                    </div>
                    <div className='absolute bottom-0'><Image height={150} width={300} src={SliderOne} /></div>
                </div>

            </div>
        </div >
    )
}

export default BannerHome