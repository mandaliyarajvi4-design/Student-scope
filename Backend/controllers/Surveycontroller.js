
const Survey = require("../models/Survey");
const Response = require("../models/Response");
const generateSurveyToken = require("../utils/Generatesurveytoken");

exports.createSurvey = async (req, res) => {
  try {
    const { title, description, category, questions = [] } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Survey title required"
      });
    }

    const survey = await Survey.create({
      userId: req.user._id,
      title,
      description,
      category,
      questions: questions.map((q, i) => ({
        ...q,
        questionId: q.questionId || `Q${i + 1}`
      }))
    });

    res.status(201).json({
      success: true,
      message: "Survey created",
      survey
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getMySurveys = async (req, res) => {
  try {
    const surveys = await Survey.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: surveys.length,
      surveys
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getSurveyById = async (req, res) => {
  try {
    const survey = await Survey.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.updateSurvey = async (req, res) => {
  try {
    const survey = await Survey.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    const { title, description, category, questions } = req.body;

    if (title !== undefined) survey.title = title;
    if (description !== undefined) survey.description = description;
    if (category !== undefined) survey.category = category;

    if (questions !== undefined) {
      survey.questions = questions.map((q, i) => ({
        ...q,
        questionId: q.questionId || `Q${i + 1}`
      }));
    }

    await survey.save();

    res.json({
      success: true,
      message: "Survey updated",
      survey
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.deleteSurvey = async (req, res) => {
  try {
    const survey = await Survey.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    await Response.deleteMany({ surveyId: survey._id });

    res.json({
      success: true,
      message: "Survey deleted"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.publishSurvey = async (req, res) => {
  try {
    const survey = await Survey.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    if (!survey.questions.length) {
      return res.status(400).json({
        success: false,
        message: "Add questions before publishing"
      });
    }

    survey.status = "published";
    survey.publicLink ||= generateSurveyToken();

    await survey.save();

    res.json({
      success: true,
      message: "Survey published",
      publicLink: `/api/surveys/public/${survey.publicLink}`,
      survey
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.unpublishSurvey = async (req, res) => {
  try {
    const survey = await Survey.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status: "draft" },
      { new: true }
    );

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    res.json({
      success: true,
      message: "Survey unpublished",
      survey
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getPublicSurvey = async (req, res) => {
  try {
    const survey = await Survey.findOne({
      publicLink: req.params.token,
      status: "published"
    }).select("-userId");

    if (!survey) {
      return res.status(404).json({
        success: false,
        message: "Survey not found"
      });
    }

    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getAllSurveys = async (req, res) => {
  try {
    const surveys = await Survey.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: surveys.length,
      surveys
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
