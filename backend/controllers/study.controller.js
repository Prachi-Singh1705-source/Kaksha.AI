exports.generateStudyMaterial = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Controller working",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};