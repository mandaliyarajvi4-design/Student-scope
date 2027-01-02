
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const users = [
      {
        _id: "676a10000000000000000001",
        name: "Rahul Patel",
        email: "rahul@gmail.com",
        password: "rahul@1234",
        mobile: "9876543210",
        role: "user"
      },
      {
        _id: "676a10000000000000000002",
        name: "Super Admin",
        email: "admin@gmail.com",
        password: "Admin@123",
        role: "superadmin"
      }
    ];

    for (const item of users) {
      const passwordHash = await bcrypt.hash(item.password, 10);
      const exists = await User.findOne({
        $or: [
          { _id: item._id },
          { email: item.email }
        ]
      });

      if (exists) {
        exists.name = item.name;
        exists.email = item.email;
        exists.password = passwordHash;
        exists.mobile = item.mobile;
        exists.role = item.role;
        await exists.save();
        console.log(`${item.email} password refreshed`);
        continue;
      }

      await User.create({
        ...item,
        password: passwordHash
      });

      console.log(`${item.email} created`);
    }
  } catch (error) {
    console.error("User Seeder Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedUsers();
