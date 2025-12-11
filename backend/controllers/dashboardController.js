exports.getDashboardData = (req, res) => {
    // Dummy static data for now
    const totalRevenue = 120000;  

    // Simulated risk logic
    const riskLevel = "Medium";

    res.json({
        totalRevenue,
        riskLevel
    });
};
