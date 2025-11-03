// API routes for /api/enquiries
// routes/enquiryRoutes.js
const express = require('express');
const router = express.Router();
const enquiryController = require('../controllers/enquiryController');
const auth = require('../middlewares/auth');

// 1. Public form API (NO AUTH)
router.post('/public', enquiryController.submitPublicEnquiry);

// --- PROTECTED ROUTES (Require JWT Auth) ---
// All routes below use the JWT middleware
router.use(auth); 

// 2. API to fetch unclaimed leads (Public Enquiries)
router.get('/public', enquiryController.fetchUnclaimedLeads);

// 3. API to fetch leads claimed by logged in users (Private Enquiries)
router.get('/private', enquiryController.fetchClaimedLeads);

// 4. API to claim leads
router.patch('/:id/claim', enquiryController.claimLead);

module.exports = router;