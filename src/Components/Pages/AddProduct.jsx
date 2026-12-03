
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AddProduct = () => {

    const navigate = useNavigate()

    const [newproduct, setNewProduct] = useState({
        title: '',
        price: '',
        description: '',
        category: '',
        image: '',
        rating: {
            rate: '',
            count: ''
        }
    })

    const handleInput = (e) => {
        const { name, value } = e.target

        if (name === 'rate' || name === 'count') {
            setNewProduct({
                ...newproduct,
                rating: {
                    ...newproduct.rating,
                    [name]: value
                }
            })
        } else {
            setNewProduct({
                ...newproduct,
                [name]: value
            })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await axios.post(
                'http://localhost:4000/products',
                newproduct
            )

            toast.success('Product added successfully!', {
                autoClose: 2000,
                onClose: () => {
                    navigate('/adminportal/products')
                }
            })

        } catch (error) {
            console.log(error)
            toast.error('Product not added!')
        }
    }

    return (
        <div className="add-product">
            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="title"
                    placeholder="Product Title"
                    value={newproduct.title}
                    onChange={handleInput}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Product Price"
                    value={newproduct.price}
                    onChange={handleInput}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={newproduct.description}
                    onChange={handleInput}
                    required
                />

                <select
                    name="category"
                    value={newproduct.category}
                    onChange={handleInput}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="men's clothing">Men's Clothing</option>
                    <option value="women's clothing">Women's Clothing</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="electronics">Electronics</option>
                    <option value="Food Items">Food Items</option>
                </select>

                <input
                    type="text"
                    name="image"
                    placeholder="Product Image URL"
                    value={newproduct.image}
                    onChange={handleInput}
                    required
                />

                <input
                    type="number"
                    step="any"
                    name="rate"
                    placeholder="Product Rating"
                    value={newproduct.rating.rate}
                    onChange={handleInput}
                    required
                />

                <input
                    type="number"
                    name="count"
                    placeholder="Rating Count"
                    value={newproduct.rating.count}
                    onChange={handleInput}
                    required
                />

                <button type="submit">
                    Add Product
                </button>

            </form>
        </div>
    )
}

export default AddProduct
