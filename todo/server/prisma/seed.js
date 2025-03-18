const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function seed() {
  try {
    // Create sample products
    const products = [
      {
        name: "Smartphone X",
        description: "The latest smartphone with advanced features.",
        price: 699.99,
        image: "https://via.placeholder.com/300?text=Smartphone+X",
        inventory: 20,
      },
      {
        name: "Laptop Pro",
        description: "Powerful laptop for professionals and gamers.",
        price: 1299.99,
        image: "https://via.placeholder.com/300?text=Laptop+Pro",
        inventory: 15,
      },
      {
        name: "Wireless Headphones",
        description: "Noise-cancelling wireless headphones with premium sound.",
        price: 199.99,
        image: "https://via.placeholder.com/300?text=Wireless+Headphones",
        inventory: 30,
      },
      {
        name: "Smartwatch",
        description:
          "Track your health and stay connected with this smartwatch.",
        price: 249.99,
        image: "https://via.placeholder.com/300?text=Smartwatch",
        inventory: 25,
      },
      {
        name: "Bluetooth Speaker",
        description:
          "Portable Bluetooth speaker with rich sound and long battery life.",
        price: 79.99,
        image: "https://via.placeholder.com/300?text=Bluetooth+Speaker",
        inventory: 40,
      },
      {
        name: "Tablet Pro",
        description:
          "High-performance tablet for productivity and entertainment.",
        price: 499.99,
        image: "https://via.placeholder.com/300?text=Tablet+Pro",
        inventory: 18,
      },
    ];

    console.log("Seeding products...");

    // Clear existing products
    await prisma.product.deleteMany();

    // Insert products
    for (const product of products) {
      await prisma.product.create({
        data: product,
      });
    }

    // Create a sample user
    console.log("Creating sample user...");

    // Clear existing users
    await prisma.user.deleteMany();

    const user = await prisma.user.create({
      data: {
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      },
    });

    console.log("Database seeded successfully!");
    console.log(
      `Created sample user with email: ${user.email} and password: password123`
    );
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
