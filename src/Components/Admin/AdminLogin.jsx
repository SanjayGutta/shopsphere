
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminLogin = () => {

    let navigate = useNavigate()

    let [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    let [showForgot, setShowForgot] = useState(false)

    let [resetData, setResetData] = useState({
        email: "",
        newPassword: "",
        confirmPassword: ""
    })

    let adminEmail = "sanjay0307@gmail.com"

    let getAdminPassword = () => {
        return localStorage.getItem('adminPassword') || "Sanju0207"
    }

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

        if (formData.email.trim().toLowerCase() !== adminEmail) {
            toast.error("Email is Invalid")
            return
        }

        if (formData.password !== getAdminPassword()) {
            toast.error("Password is Invalid")
            return
        }

        toast.success("Admin Login Success")
        navigate('/adminportal')
    }

    let handleForgot = (e) => {
        e.preventDefault()

        if (resetData.email.trim().toLowerCase() !== adminEmail) {
            toast.error("Admin Email is Invalid")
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

        localStorage.setItem('adminPassword', resetData.newPassword)

        toast.success("Admin Password Updated Successfully")

        setShowForgot(false)

        setResetData({
            email: "",
            newPassword: "",
            confirmPassword: ""
        })
    }

    return (
        <div className="admin-login">

            {showForgot ? (

                <form onSubmit={handleForgot}>
                    <h2>Forgot Password</h2>

                    <input
                        type="email"
                        placeholder="Enter Admin Email"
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
                    <h2>Admin Login</h2>

                    <input
                        type="email"
                        placeholder="Enter Your E-mail Address"
                        name="email"
                        value={formData.email}
                        onChange={handleInput}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Your Password"
                        name="password"
                        value={formData.password}
                        onChange={handleInput}
                        required
                    />

                    <button type="submit">
                        Admin Login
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

export default AdminLogin
