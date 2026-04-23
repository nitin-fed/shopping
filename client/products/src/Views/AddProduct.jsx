import React, { useState } from "react";
import {
    Box,
    TextField,
    Button,
    FormControlLabel,
    Checkbox,
    Typography,
    Stack,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "",
        desc: "",
        brand: "",
        price: "",
        category: "",
        releaseDate: "",
        available: false,
        quantity: "",
    });

    // Handle input change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setProduct((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...product,
            price: parseFloat(product.price),
            quantity: parseInt(product.quantity),
        };

        try {
            const response = await fetch("http://localhost:8080/addProduct", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert("Product added successfully!");
                navigate("/view");
            } else {
                alert("Failed to add product");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Server error");
        }
    };

    // Cancel → go back to product view
    const handleCancel = () => {
        navigate("/view");
    };

    return (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 3, }}>
            <Typography variant="h5" mb={2}>
                Add Product
            </Typography>

            <form onSubmit={handleSubmit} >
                <Stack spacing={2} sx={{ mt: 3, }}>

                    <TextField
                        label="Name"
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Description"
                        name="desc"
                        value={product.desc}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Brand"
                        name="brand"
                        value={product.brand}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Price"
                        name="price"
                        type="number"
                        value={product.price}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Category"
                        name="category"
                        value={product.category}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Release Date"
                        name="releaseDate"
                        type="date"
                        value={product.releaseDate}
                        onChange={handleChange}
                        fullWidth
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                name="available"
                                checked={product.available}
                                onChange={handleChange}
                            />
                        }
                        label="Available"
                    />

                    <TextField
                        label="Quantity"
                        name="quantity"
                        type="number"
                        value={product.quantity}
                        onChange={handleChange}
                        fullWidth
                    />

                    {/* Buttons */}
                    <Stack direction="row" spacing={2}>
                        <Button variant="contained" color="primary" type="submit">
                            Submit
                        </Button>

                        <Button variant="outlined" color="secondary" onClick={handleCancel}>
                            Cancel
                        </Button>
                    </Stack>

                </Stack>
            </form>
        </Box>
    );
}