import React from 'react'
import"./contact.css"
function contact() {
  return (
    <div className='contact'>
      <form action="https://formspree.io/f/xzzzbvnl
" method='POST'>
        <input type="text" placeholder='Enter Your Name...' name='Username' required />
        <input type="email" placeholder='Enter Your Email..'  name='email' required />
        <textarea name="message" placeholder="Enter Your Message... "required></textarea>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default contact
