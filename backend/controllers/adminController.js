const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const getDashboardStats = async (req, res, next) => {
  try {
    const [totalOrders, totalCustomers, totalProducts, recentOrders, paidOrders] =
      await Promise.all([
        Order.countDocuments(),
        User.countDocuments({ role: 'customer' }),
        Product.countDocuments(),
        Order.find()
          .populate('user', 'name email')
          .sort({ createdAt: -1 })
          .limit(8),
        Order.find({ orderStatus: { $ne: 'cancelled' } }).select('totalAmount'),
      ]);

    const totalSales = paidOrders.reduce(
      (sum, order) => sum + (order.totalAmount || 0),
      0
    );

    res.json({
      stats: {
        totalSales,
        totalOrders,
        totalCustomers,
        totalProducts,
      },
      recentOrders,
    });
  } catch (error) {
    next(error);
  }
};

const getAllCustomers = async (req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json({ customers });
  } catch (error) {
    next(error);
  }
};

const toggleCustomerStatus = async (req, res, next) => {
  try {
    const customer = await User.findById(req.params.id).select('-password');
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    customer.isActive = !customer.isActive;
    await customer.save();
    res.json({ customer });
  } catch (error) {
    next(error);
  }
};

const getCustomerOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.params.id }).sort({
      createdAt: -1,
    });
    res.json({ orders });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getAllCustomers,
  toggleCustomerStatus,
  getCustomerOrders,
};
