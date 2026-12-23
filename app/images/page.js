import React from 'react'
import sample_image from '../../assets/background.webp'
import Image from 'next/image'
const page = () => {
  return (
    <div>
        We will show the image here
        {/* <img src={sample_image} alt="" /> */}
        <Image src={sample_image} alt='picture'/>
        <Image src={sample_image} alt='picture' height={"10"} width={"10"}/>
    </div>
  )
}

export default page