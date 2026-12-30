
const Survey = require("../models/Survey");
const Response = require("../models/Response");

exports.submitResponse = async (req, res) => {
  try {
    const { answers } = req.body;

    const survey = await Survey.findOne({
      publicLink: req.params.token,
      status: "published"
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Answers must be an array"
      });
    }

    const validAnswers = [];

    for (const question of survey.questions) {
      const item = answers.find(
        a => a.questionId === question.questionId
      );

      const empty = !item ||
        item.answer === "" ||
        item.answer === null ||
        (Array.isArray(item.answer) && item.answer.length === 0);

      if (question.required && empty) {
        return res.status(400).json({
          success: false,
          message: `Answer required: ${question.questionText}`
        });
      }

      if (item) {
        validAnswers.push({
          questionId: question.questionId,
          questionText: question.questionText,
          answer: item.answer
        });
      }
    }

    const response = await Response.create({
      surveyId: survey._id,
      answers: validAnswers
    });

    res.status(201).json({
      success: true,
      message: "Response submitted",
      responseId: response._id
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getSurveyResponses = async (req, res) => {
  try {
    const survey = await Survey.findOne({
      _id: req.params.surveyId,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    const responses = await Response.find({
      surveyId: survey._id
    }).sort({ submittedAt: -1 });

    res.json({
      success: true,
      count: responses.length,
      responses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getResponseById = async (req, res) => {
  try {
    const response = await Response.findById(req.params.id)
      .populate("surveyId");

    if (
      !response ||
      !response.surveyId ||
      response.surveyId.userId.toString() !== req.user._id.toString()
    ) {
      return res.status(404).json({
        success: false,
        message: "Response not found"
      });
    }

    res.json({ success: true, response });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const surveys = await Survey.find({
      userId: req.user._id
    });

    const ids = surveys.map(s => s._id);

    const totalResponses = await Response.countDocuments({
      surveyId: { $in: ids }
    });

    res.json({
      success: true,
      statistics: {
        totalSurveys: surveys.length,
        publishedSurveys: surveys.filter(
          s => s.status === "published"
        ).length,
        draftSurveys: surveys.filter(
          s => s.status === "draft"
        ).length,
        totalResponses
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
