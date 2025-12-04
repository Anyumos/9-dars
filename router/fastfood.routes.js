const {Router} = require("express")
const { getAllFastFoods, getOneFastFoods, addFastFood, updateFastFood, deleteFastFood } = require("../controller/fastfood.controller")

const fastFoodRouter = Router()

fastFoodRouter.get("/get_all_fastfoods", getAllFastFoods)
fastFoodRouter.get("/get_one_fastfood/:id", getOneFastFoods)
fastFoodRouter.post("/add_fastfood", addFastFood)
fastFoodRouter.post("/update_fastfood/:id", updateFastFood)
fastFoodRouter.post("/delete_fastfood/:id", deleteFastFood)

module.exports = fastFoodRouter