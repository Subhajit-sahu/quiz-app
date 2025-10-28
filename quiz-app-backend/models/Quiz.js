import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  questions: [
    {
      question: String,
      options: [String],
      answer: String
    }
  ]
}, { timestamps: true });

export default mongoose.model("Quiz", quizSchema);
