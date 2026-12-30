
require("dotenv").config();

const mongoose = require("mongoose");
const Survey = require("../models/Survey");
const User = require("../models/User");

const seedSurvey = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Find demo user using email
    const creator = await User.findOne({
      email: "rahul@gmail.com"
    });

    if (!creator) {
      throw new Error(
        "Demo user not found. Run userSeeder first."
      );
    }

    const exists = await Survey.findById(
      "676a20000000000000000001"
    );

    if (exists) {
      console.log("Survey already exists");
      return;
    }

    await Survey.create({
      _id: "676a20000000000000000001",
      userId: creator._id,
      title: "Customer Satisfaction Survey",
      description: "Please share your experience.",
      category: "Customer Feedback",
      publicLink: "abc123xyz",
      status: "published",

      questions: [
        {
          questionId: "Q1",
          questionText: "What is your name?",
          questionType: "short_text",
          required: true
        },
        {
          questionId: "Q2",
          questionText: "How satisfied are you?",
          questionType: "radio",
          options: ["Excellent", "Good", "Average", "Poor"],
          required: true
        },
        {
          questionId: "Q3",
          questionText: "Which services have you used?",
          questionType: "checkbox",
          options: [
            "Web Development",
            "Mobile App",
            "Digital Marketing"
          ],
          required: true
        },
        {
          questionId: "Q4",
          questionText: "Any suggestions?",
          questionType: "long_text",
          required: false
        }
      ]
    });

    console.log("Survey Seeder Successful");

  } catch (error) {
    console.error("Survey Seeder Error:", error.message);

  } finally {
    await mongoose.disconnect();
  }
};

seedSurvey();
