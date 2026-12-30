
const mongoose = require("mongoose");
require("dotenv").config();

const Response = require("../models/Response");
const Survey = require("../models/Survey");

const responseSeeder = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        // Check Survey
        const survey = await Survey.findById(
            "676a20000000000000000001"
        );

        if (!survey) {
            throw new Error(
                "Survey not found. Run surveySeeder first."
            );
        }

        // Check existing Response
        const existingResponse = await Response.findById(
            "676a30000000000000000001"
        );

        if (existingResponse) {
            console.log("Response already exists!");
            return;
        }

        // Create Response
        const response = await Response.create({
            _id: "676a30000000000000000001",

            surveyId: survey._id,

            answers: [
                {
                    questionId: "Q1",
                    questionText: "What is your name?",
                    answer: "Amit Shah"
                },
                {
                    questionId: "Q2",
                    questionText:
                        "How satisfied are you with our service?",
                    answer: "Excellent"
                },
                {
                    questionId: "Q3",
                    questionText:
                        "Which services have you used?",
                    answer: [
                        "Web Development",
                        "Mobile App"
                    ]
                },
                {
                    questionId: "Q4",
                    questionText: "Any suggestions?",
                    answer:
                        "Excellent service and support."
                }
            ],

            submittedAt: new Date(
                "2026-12-25T11:00:00.000Z"
            )
        });

        console.log("Response Created Successfully!");
        console.log(response);

    } catch (error) {
        console.error(
            "Response Seeder Error:",
            error.message
        );

        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

responseSeeder();
