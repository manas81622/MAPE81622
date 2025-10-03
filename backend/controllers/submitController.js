// backend/controllers/submitController.js

const Report = require('../models/Report');

// This handler can be removed if you are not using the /submit route anymore
exports.handleSubmit = (req, res) => {
  res.status(200).json({ message: 'Submit endpoint is working.' });
};


// 👇 This is the function with the likely error.
// Make sure "exports.handleReportSubmission" is written exactly like this.
exports.handleReportSubmission = async (req, res) => {
    try {
        const { plotData, description, userId } = req.body;
        const parsedPlotData = JSON.parse(plotData);

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'Error: No photos were uploaded.' });
        }
        
        const photoPaths = req.files.map(file => file.path);

        const newReport = new Report({
            location: {
                type: 'Point',
                coordinates: [parsedPlotData.location.lng, parsedPlotData.location.lat]
            },
            address: parsedPlotData.address,
            building: parsedPlotData.building,
            road: parsedPlotData.road,
            plot: parsedPlotData.plot,
            description: description,
            photos: photoPaths,
            user: userId,
        });

        await newReport.save();
        res.status(201).json({ message: 'Report submitted and saved successfully!' });

    } catch (error) {
        console.error('Error saving report:', error);
        res.status(500).json({ message: 'Server error while saving the report.' });
    }
  
};

exports.getAllReports = async (req, res) => {
    try {
      const reports = await Report.find({}); // find({}) gets all documents
      res.status(200).json(reports);
    } catch (error) {
      console.error('Error fetching reports:', error);
      res.status(500).json({ message: 'Server error while fetching reports.' });
    }

};