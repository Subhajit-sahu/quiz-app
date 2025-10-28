import History from "../models/History.js";

// Add new attempt
export const addHistory = async (req, res) => {
  const { section, score } = req.body;

  try {
    const history = await History.create({
      userId: req.user.id,
      section,
      score
    });

    res.status(201).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get history for a user
export const getHistory = async (req, res) => {
  try {
    const histories = await History.find({ userId: req.user.id }).sort({ attemptedAt: -1 });
    res.status(200).json(histories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
