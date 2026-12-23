'use client'
import React, { use } from 'react'

const page = ({params}) => {

  const {username} = use(params)
  return (
    <div>
        <h1>Nice to meet you. {username}</h1>
    </div>
  )
}

export default page