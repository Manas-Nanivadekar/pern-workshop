const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("E-commerce API is running");
});

// API Routes
// Product Routes

// TODO: Implement GET endpoint to fetch all products
// This endpoint should:
// 1. Use Prisma to fetch all products from the database
// 2. Return the products as JSON
// 3. Handle errors appropriately
// HINT: Use prisma.product.findMany()

app.get("/api/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Error fetching products" });
  }
});

// TODO: Implement GET endpoint to fetch a single product by ID
// This endpoint should:
// 1. Extract the product ID from request parameters
// 2. Use Prisma to find the product by ID
// 3. Return 404 if the product is not found
// 4. Return the product as JSON if found
// 5. Handle errors appropriately
// HINT: Use prisma.product.findUnique({ where: { id: Number(id) } })

app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Error fetching product" });
  }
});

// TODO: Implement POST endpoint to create a new product
// This endpoint should:
// 1. Extract product data from request body
// 2. Validate the incoming data
// 3. Use Prisma to create a new product
// 4. Return the created product with 201 status
// 5. Handle errors appropriately
// HINT: Use prisma.product.create({ data: { ... } })

app.post("/api/products", async (req, res) => {
  try {
    const { name, description, price, image, inventory } = req.body;

    const newProduct = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        image,
        inventory: parseInt(inventory) || 0,
      },
    });

    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Error creating product" });
  }
});

// TODO: Implement PUT endpoint to update a product
// This endpoint should:
// 1. Extract the product ID from request parameters
// 2. Extract updated product data from request body
// 3. Use Prisma to update the product
// 4. Return the updated product
// 5. Handle errors appropriately
// HINT: Use prisma.product.update({ where: { id: Number(id) }, data: { ... } })

app.put("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, image, inventory } = req.body;

    const updatedProduct = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        name,
        description,
        price: parseFloat(price),
        image,
        inventory: parseInt(inventory),
      },
    });

    res.json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: "Error updating product" });
  }
});

// TODO: Implement DELETE endpoint to remove a product
// This endpoint should:
// 1. Extract the product ID from request parameters
// 2. Use Prisma to delete the product
// 3. Return success message
// 4. Handle errors appropriately
// HINT: Use prisma.product.delete({ where: { id: Number(id) } })

app.delete("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.product.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "Error deleting product" });
  }
});

// Cart Routes
app.get("/api/cart/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // Get the active cart for the user, or create one if it doesn't exist
    let cart = await prisma.cart.findFirst({
      where: { userId: Number(userId) },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId: Number(userId),
        },
        include: {
          items: true,
        },
      });
    }

    res.json(cart);
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ error: "Error fetching cart" });
  }
});

app.post("/api/cart/items", async (req, res) => {
  try {
    const { cartId, productId, quantity } = req.body;

    // Check if the item already exists in the cart
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: Number(cartId),
        productId: Number(productId),
      },
    });

    if (existingItem) {
      // Update the quantity
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + Number(quantity),
        },
        include: {
          product: true,
        },
      });

      return res.json(updatedItem);
    }

    // Create a new cart item
    const newItem = await prisma.cartItem.create({
      data: {
        cartId: Number(cartId),
        productId: Number(productId),
        quantity: Number(quantity),
      },
      include: {
        product: true,
      },
    });

    res.status(201).json(newItem);
  } catch (error) {
    console.error("Error adding item to cart:", error);
    res.status(500).json({ error: "Error adding item to cart" });
  }
});

app.put("/api/cart/items/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const updatedItem = await prisma.cartItem.update({
      where: { id: Number(id) },
      data: {
        quantity: Number(quantity),
      },
      include: {
        product: true,
      },
    });

    res.json(updatedItem);
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ error: "Error updating cart item" });
  }
});

// TODO: Implement DELETE endpoint to remove an item from the cart
// This endpoint should:
// 1. Extract the cart item ID from request parameters
// 2. Use Prisma to delete the cart item
// 3. Return success message
// 4. Handle errors appropriately
// HINT: Use prisma.cartItem.delete({ where: { id: Number(id) } })

app.delete("/api/cart/items/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.cartItem.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Error removing item from cart:", error);
    res.status(500).json({ error: "Error removing item from cart" });
  }
});

// User Routes
app.post("/api/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ error: "User already exists with this email" });
    }

    // Create new user
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password, // In a real app, you would hash this password
      },
    });

    // Remove password from response
    const { password: _, ...user } = newUser;

    res.status(201).json(user);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Error creating user" });
  }
});

// Order Routes
app.post("/api/orders", async (req, res) => {
  try {
    const { userId, cartId } = req.body;

    // Get the cart with items
    const cart = await prisma.cart.findUnique({
      where: { id: Number(cartId) },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty or does not exist" });
    }

    // Calculate the total
    const total = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    // Create the order
    const order = await prisma.order.create({
      data: {
        userId: Number(userId),
        total,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Clear the cart
    await prisma.cartItem.deleteMany({
      where: { cartId: Number(cartId) },
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Error creating order" });
  }
});

app.get("/api/orders/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await prisma.order.findMany({
      where: { userId: Number(userId) },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Error fetching orders" });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
