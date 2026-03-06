const express = require("express")

const app = express()
const PORT = 3000

app.use(express.json())

let products = [
  { id: 1, name: "брелочек красивый", price: 5499 },
  { id: 2, name: "бутылка из под воды (пустая)", price: 799 }
]

function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`)
  next()
}

app.use(logger)

app.get("/products", (req, res) => {
  res.json(products)
})

app.get("/products/:id", (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id))

  if (!product) {
    return res.status(404).json({ message: "нет такого" })
  }

  res.json(product)
})

app.post("/products", (req, res) => {
  const { id, name, price } = req.body

  const product = { id, name, price }

  products.push(product)

  res.status(201).json(product)
})

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id)
  const { name, price } = req.body

  const product = products.find(p => p.id === id)

  if (!product) {
    return res.status(404).json({ message: "нет такого" })
  }

  product.name = name
  product.price = price

  res.json(product)
})

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id)

  const index = products.findIndex(p => p.id === id)

  if (index === -1) {
    return res.status(404).json({ message: "нет такого" })
  }

  const deleted = products.splice(index, 1)

  res.json(deleted)
})

app.listen(PORT, () => {
  console.log(`порт ${PORT}`)
})