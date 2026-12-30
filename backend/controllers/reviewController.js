const Review = require('../models/Review');
const Product = require('../models/Product');

const recalculateProductRating = async (productId) => {
  const reviews = await Review.find({ product: productId });
  const count = reviews.length;
  const avg =
    count > 0
      ? reviews.reduce((sum, item) => sum + item.rating, 0) / count
      : 0;

  await Product.findByIdAndUpdate(productId, {
    ratingsAverage: Number(avg.toFixed(1)),
    ratingsCount: count,
  });
};

const getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json({ reviews });
  } catch (error) {
    next(error);
  }
};

const addReview = async (req, res, next) => {
  try {
    const { rating, title, comment } = req.body;
    const { productId } = req.params;

    if (!rating || !comment) {
      return res.status(400).json({ message: 'Rating and comment are required' });
    }

    const existing = await Review.findOne({
      product: productId,
      user: req.user._id,
    });

    if (existing) {
      existing.rating = Number(rating);
      existing.title = title || '';
      existing.comment = comment;
      await existing.save();
      await recalculateProductRating(productId);
      const populated = await existing.populate('user', 'name');
      return res.json({ review: populated });
    }

    const review = await Review.create({
      product: productId,
      user: req.user._id,
      rating: Number(rating),
      title: title || '',
      comment,
    });

    await recalculateProductRating(productId);
    const populated = await review.populate('user', 'name');
    res.status(201).json({ review: populated });
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to delete this review' });
    }

    const productId = review.product;
    await review.deleteOne();
    await recalculateProductRating(productId);

    res.json({ message: 'Review deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProductReviews, addReview, deleteReview };
