import mongoose from "mongoose";
import dotenv from "dotenv";
import Question from "./models/questionModel.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    correctAnswer: "Paris",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    question: "Who invented JavaScript?",
    options: ["Brendan Eich", "Bill Gates", "Elon Musk", "Mark Zuckerberg"],
    correctAnswer: "Brendan Eich",
    category: "Programming",
    difficulty: "Medium"
  }
];

const importData = async () => {
  try {
    await Question.deleteMany();
    await Question.insertMany(questions);
    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
