const express =
  require("express");

const Order =
  require("../models/Order");

const router =
  express.Router();


// CREATE ORDER
router.post(
  "/",
  async (req, res) => {

    const order =
      new Order(req.body);

    await order.save();

    res.json({
      message:
        "Order Placed",
    });
  }
);

module.exports = router;