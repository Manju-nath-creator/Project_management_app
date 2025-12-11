// backend/controllers/insightController.js

exports.calculateProjectRisk = (req, res) => {
    const project = {
        id: 1,
        budget: 100000,
        spent: 85000,
        progress: 50
    };

    let riskScore = 0;
    let riskLevel = "Low";

    const budgetUsedPercent = (project.spent / project.budget) * 100;

    if (budgetUsedPercent > project.progress + 20) {
        riskScore += 50;
    }

    if (riskScore > 60) riskLevel = "Critical";
    else if (riskScore > 30) riskLevel = "High";
    else riskLevel = "Medium";

    res.json({
        projectId: project.id,
        risk_score: riskScore,
        risk_level: riskLevel
    });
};
