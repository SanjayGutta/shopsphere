
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const UsersRegister = ({ onRegistered }) => {

  let [formData, setFormData] = useState({
    name: "",
    email: "",
    Password: "",
    confirmPassword: ""
  })

  let handleInput = (e) => {
    let { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  let handleSubmit = async (e) => {
    e.preventDefault()

    try {
      let { name, email, Password, confirmPassword } = formData

      if (Password !== confirmPassword) {
        toast.error("Passwords do not match")
        return
      }

      let resp = await axios.get('http://localhost:4000/users')

      let existingUser = resp.data.find(
        user => user.email?.toLowerCase() === email.trim().toLowerCase()
      )

      if (existingUser) {
        toast.error("User Already Registered! Please Login.")
        return
      }

      await axios.post('http://localhost:4000/users', {
        name: name.trim(),
        email: email.trim(),
        Password: Password
      })

      toast.success("Registration Successful!")

      setFormData({
        name: "",
        email: "",
        Password: "",
        confirmPassword: ""
      })

      onRegistered()

    } catch (error) {
      console.log(error)
      toast.error("Registration Failed!")
    }
  }

  return (
    <div className="user-register">

      <form onSubmit={handleSubmit}>

        <h2>New User Registration</h2>

        <input
          type="text"
          placeholder="Enter Your Name"
          name="name"
          value={formData.name}
          onChange={handleInput}
          required
        />

        <input
          type="email"
          placeholder="Enter Your E-mail"
          name="email"
          value={formData.email}
          onChange={handleInput}
          required
        />

        <input
          type="password"
          placeholder="Enter Your Password"
          name="Password"
          value={formData.Password}
          onChange={handleInput}
          required
        />

        <input
          type="password"
          placeholder="Confirm Your Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleInput}
          required
        />

        <button type="submit">
          Register
        </button>

      </form>

    </div>
  )
}

export default UsersRegister
