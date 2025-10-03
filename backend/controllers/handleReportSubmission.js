// backend/controllers/submitController.js

const Report = require('../models/Report');

// This is your original handler (can be left as is or removed if unused)
exports.handleSubmit = (req, res) => {
  // ... your logic for the /submit route
};


// 👇 ADD THIS NEW FUNCTION for handling the report with photos
exports.handleReportSubmission = async (req, res) => {
    try {
        // Multer puts text fields in req.body and files in req.files
        const { plotData, description, userId } = req.body;
        const parsedPlotData = JSON.parse(plotData);

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'Error: No photos were uploaded.' });
        }
        
        // Get the paths of the uploaded files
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