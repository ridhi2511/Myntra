import React from 'react'
import {memo} from 'react'
import MyContext from './MyContext'
const Today = () => {
// console.log("today component rendered")
const value= React.useContext(MyContext)
  return (
    <div>
      <h1>Today is {value}</h1>             
    </div>
  )
}

export default memo(Today)
