const express=require("express");

const router=express.Router();

const protect=
require("../middleware/authMiddleware");

const {
getProductivityInsights,
refreshProductivityInsights,
}=require("../controllers/productivityController");

router.get(
  "/:projectId/productivity",
  protect,
  getProductivityInsights
);

router.post(
  "/:projectId/refresh",
  protect,
  refreshProductivityInsights
);

module.exports=router;