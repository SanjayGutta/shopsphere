
import React, { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UsersLogin from './Users/UsersLogin'
import UserRegister from './Users/UserRegister'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import bg from '../assets/ShopSphere.png'

const LandingPage = () => {

    let [selected, setSelected] = useState("")
    let [showRegister, setShowRegister] = useState(false)

    let handleBack = () => {
        setSelected("")
        setShowRegister(false)
    }

    return (
        <>
            <div
                className="landing-page"
                style={{ backgroundImage: `url(${bg})` }}
            >
                <div className="container">

                    {!selected && !showRegister && (
                        <>
                            <div className="btnbox">
                                <button onClick={() => setSelected("admin")}>
                                    Admin
                                </button>

                                <button onClick={() => setSelected("user")}>
                                    User
                                </button>
                            </div>

                            <div className="forget">
                                <p>
                                    New User?
                                    <button
                                        type="button"
                                        onClick={() => setShowRegister(true)}
                                    >
                                        Register Here
                                    </button>
                                </p>
                            </div>
                        </>
                    )}

                    {(selected || showRegister) && (
                        <button
                            type="button"
                            className="back-btn"
                            onClick={handleBack}
                        >
                            ← Back
                        </button>
                    )}

                    <div className="formbox">

                        {selected === "admin" && (
                            <AdminLogin />
                        )}

                        {selected === "user" && !showRegister && (
                            <UsersLogin />
                        )}

                        {showRegister && (
                            <UserRegister
                                onRegistered={() => {
                                    setShowRegister(false)
                                    setSelected("user")
                                }}
                            />
                        )}

                    </div>

                </div>
            </div>

            <ToastContainer position="top-right" autoClose={2500} />
        </>
    )
}

export default LandingPage
