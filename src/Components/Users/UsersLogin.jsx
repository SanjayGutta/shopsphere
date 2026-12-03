
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin = () => {

    let navigate = useNavigate()

    let [usersData, setUsersData] = useState([])
    let [showForgot, setShowForgot] = useState(false)

    let [formData, setFormData] = useState({
        emailfield: "",
        Passwordfield: ""
    })

    let [resetData, setResetData] = useState({
        email: "",
        newPassword: "",
        confirmPassword: ""
    })

    let fetchApi = async () => {
        try {
            let resp = await axios.get('http://localhost:4000/users')
            setUsersData(resp.data)
        }
        catch (error) {
            toast.error("Failed to fetch users")
        }
    }

    useEffect(() => {
        fetchApi()
    }, [])

    let handleInput = (e) => {
        let { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    let handleResetInput = (e) => {
        let { name, value } = e.target

        setResetData({
            ...resetData,
            [name]: value
        })
    }

    let handleSubmit = (e) => {
        e.preventDefault()

        let user = usersData.find(
            elem => elem.email.toLowerCase() === formData.emailfield.trim().toLowerCase()
        )

        if (!user) {
            toast.error("Email is Invalid")
            return
        }

        if (formData.Passwordfield !== user.Password) {
            toast.error("Password is Invalid")
            return
        }

        toast.success("Login Success")

        localStorage.setItem('userLogin', 'true')

        navigate('/usersportal', { replace: true })
    }

    let handleForgot = async (e) => {
        e.preventDefault()

        try {
            let user = usersData.find(
                elem => elem.email.toLowerCase() === resetData.email.trim().toLowerCase()
            )

            if (!user) {
                toast.error("Email is not Registered")
                return
            }

            if (resetData.newPassword.length < 6) {
                toast.error("Password must contain at least 6 characters")
                return
            }

            if (resetData.newPassword !== resetData.confirmPassword) {
                toast.error("Passwords do not match")
                return
            }

            await axios.patch(
                `http://localhost:4000/users/${user.id}`,
                { Password: resetData.newPassword }
            )

            toast.success("Password Updated Successfully")

            setShowForgot(false)

            setResetData({
                email: "",
                newPassword: "",
                confirmPassword: ""
            })

            fetchApi()
        }
        catch (error) {
            toast.error("Failed to reset password")
        }
    }

    return (
        <div className="user-login">

            {showForgot ? (

                <form onSubmit={handleForgot}>
                    <h2>Forgot Password</h2>

                    <input
                        type="email"
                        placeholder="Enter Registered Email"
                        name="email"
                        value={resetData.email}
                        onChange={handleResetInput}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter New Password"
                        name="newPassword"
                        value={resetData.newPassword}
                        onChange={handleResetInput}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Confirm New Password"
                        name="confirmPassword"
                        value={resetData.confirmPassword}
                        onChange={handleResetInput}
                        required
                    />

                    <button type="submit">
                        Reset Password
                    </button>

                    <button
                        type="button"
                        onClick={() => setShowForgot(false)}
                    >
                        Back to Login
                    </button>
                </form>

            ) : (

                <form onSubmit={handleSubmit}>
                    <h2>User Login</h2>

                    <input
                        type="email"
                        placeholder="Enter Your E-mail Address"
                        name="emailfield"
                        value={formData.emailfield}
                        onChange={handleInput}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Your Password"
                        name="Passwordfield"
                        value={formData.Passwordfield}
                        onChange={handleInput}
                        required
                    />

                    <button type="submit">
                        User Login
                    </button>

                    <div className="forget">
                        <button
                            type="button"
                            onClick={() => setShowForgot(true)}
                        >
                            Forgot Password?
                        </button>
                    </div>
                </form>

            )}

        </div>
    )
}

export default UsersLogin
