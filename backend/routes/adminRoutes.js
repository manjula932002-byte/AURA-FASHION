const express = require('express');
const {
  getDashboardStats,
  getAllCustomers,
  toggleCustomerStatus,
  getCustomerOrders,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect, adminOnly);
router.get('/stats', getDashboardStats);
router.get('/customers', getAllCustomers);
router.put('/customers/:id/toggle', toggleCustomerStatus);
router.get('/customers/:id/orders', getCustomerOrders);

module.exports = router;
