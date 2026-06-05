import express from "express";
import cors from "cors";
import fetch from "node-fetch";
const app = express();

const port = 5000
app.use(cors({ origin: ['http://localhost:3000'] }))
app.use(express.json())

app.get('/api/v1/', (req, res) => {
    res.json({ message: 'Hello World' })
})


app.get('/api/v1/books', async (req, res) => {
    try {
        const response = await fetch('http://localhost:8000/api/v1/books')
        const data = await response.json()
        res.json(data)
    } catch (error) {
        console.error('Error fetching books:', error)
        res.status(500).json({ error: 'Failed to fetch books' })
    }
})
// Dummy users data
app.get('/api/v1/users', (req, res) => {
    res.json({
        source: "Express.js Backend",
        data: [
            { id: 1, name: "Rahul Sharma", email: "rahul@example.com", role: "Admin" },
            { id: 2, name: "Priya Patel", email: "priya@example.com", role: "Editor" },
            { id: 3, name: "Amit Kumar", email: "amit@example.com", role: "Viewer" },
        ]
    })
})

// Dummy products data
app.get('/api/v1/products', (req, res) => {
    res.json({
        source: "Express.js Backend",
        data: [
            { id: 1, name: "Wireless Headphones", price: 2499, stock: 45 },
            { id: 2, name: "Mechanical Keyboard", price: 3999, stock: 22 },
            { id: 3, name: "USB-C Hub", price: 1299, stock: 78 },
        ]
    })
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})