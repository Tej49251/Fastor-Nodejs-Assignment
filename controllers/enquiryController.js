// Logic for enquiry routes (Claim, Fetch, Submit)
// controllers/enquiryController.js
const { Enquiry } = require('../models');
const { Op } = require('sequelize');

// POST /api/enquiries/public - Public form API (No Auth)
exports.submitPublicEnquiry = async (req, res) => {
  try {
    const { name, email, courseInterest } = req.body;
    
    // Create new enquiry (claimed defaults to false, counselorId defaults to NULL)
    const newEnquiry = await Enquiry.create({
      name,
      email,
      courseInterest,
    });

    res.status(201).json({ message: 'Enquiry submitted successfully. A counselor will be in touch shortly.', enquiry: newEnquiry });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to submit enquiry.', error: error.message });
  }
};

// GET /api/enquiries/public - Fetch Unclaimed Leads (Public Enquiries) (Auth Required)
exports.fetchUnclaimedLeads = async (req, res) => {
  try {
    // Query where claimed is FALSE OR counselorId is NULL
    const unclaimedLeads = await Enquiry.findAll({
      where: {
        [Op.or]: [
          { claimed: false },
          { counselorId: null }
        ]
      },
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(unclaimedLeads);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch public enquiries.', error: error.message });
  }
};

// GET /api/enquiries/private - Fetch Leads claimed by logged in users (Private Enquiries) (Auth Required)
exports.fetchClaimedLeads = async (req, res) => {
  try {
    const counselorId = req.user; // Retrieved from the auth middleware

    const claimedLeads = await Enquiry.findAll({
      where: {
        counselorId: counselorId,
        claimed: true // Ensure consistency, though counselorId !== null implies claimed=true based on business logic
      },
      order: [['updatedAt', 'DESC']]
    });

    res.status(200).json(claimedLeads);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch private enquiries.', error: error.message });
  }
};

// PATCH /api/enquiries/:id/claim - API to claim leads (Auth Required)
exports.claimLead = async (req, res) => {
  try {
    const { id } = req.params;
    const counselorId = req.user; // ID of the logged-in employee

    const enquiry = await Enquiry.findByPk(id);

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found.' });
    }

    // CRITICAL BUSINESS LOGIC: Check if already claimed
    if (enquiry.claimed === true || enquiry.counselorId !== null) {
      // Use 409 Conflict to indicate that the resource's current state conflicts with the request
      return res.status(409).json({ message: 'This lead has already been claimed by another counselor.' });
    }

    // Claim the lead
    enquiry.claimed = true;
    enquiry.counselorId = counselorId;
    await enquiry.save();

    res.status(200).json({ message: 'Lead claimed successfully.', enquiry });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to claim lead.', error: error.message });
  }
};