// Run with: node seed.js
require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");

const seed = async () => {
  await connectDB();

  await User.deleteMany({ email: "admin@example.com" });
  await Product.deleteMany({});

  const admin = await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  });

  const sampleProducts = [
    { name: "Wireless Mouse", description: "Ergonomic 2.4GHz wireless mouse", price: 599, category: "Electronics", stock: 50, createdBy: admin._id },
    { name: "Mechanical Keyboard", description: "RGB backlit mechanical keyboard", price: 2499, category: "Electronics", stock: 30, createdBy: admin._id },
    { name: "Cotton T-Shirt", description: "100% cotton crew neck t-shirt", price: 399, category: "Apparel", stock: 100, createdBy: admin._id },
    { name: "Running Shoes", description: "Lightweight breathable running shoes", price: 1999, category: "Footwear", stock: 40, createdBy: admin._id },
  ];

  await Product.insertMany(sampleProducts);

  console.log("Seed data created:");
  console.log("  Admin login -> email: admin@example.com | password: admin123");
  console.log(`  ${sampleProducts.length} sample products added`);
  process.exit();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
