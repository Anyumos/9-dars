const { read_file, write_file } = require("../fs/file-manager");
const { v4 } = require("uuid");

const getAllFastFoods = async (req, res) => {
  try {
    const fastfoods = read_file("fastfood.json");
    res.status(200).render("index", { fastfoods });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const addFastFood = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const fastfood = read_file("fastfood.json");

    fastfood.push({
      id: v4(),
      title,
      price,
      description,
      time: `${new Date().getHours()}:${new Date().getMinutes()}`,
    });

    write_file("fastfood.json", fastfood);
    res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getOneFastFoods = async (req, res) => {
  try {
    const { id } = req.params;
    const fastfoods = read_file("fastfood.json");

    const foundedFastFood = fastfoods.find((fastfood) => fastfood.id === id);

    if (!foundedFastFood) {
      return res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
    }

    res.status(200).render("details", { foundedFastFood });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateFastFood = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price } = req.body;
    const fastfood = read_file("fastfood.json");

    const foundedFastFood = fastfood.find((product) => product.id === id);

    if (!foundedFastFood) {
      return res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
    }

    fastfood.forEach((item) => {
      if (item.id === id) {
        item.title = title ? title : item.title;
        item.description = description ? description : item.description;
        item.price = price ? price : item.price;
      }
    });

    write_file("fastfood.json", fastfood);
    res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteFastFood = async (req, res) => {
  try {
    const { id } = req.params;
    const fastfood = read_file("fastfood.json");

    const foundedFastFood = fastfood.find((fastfood) => fastfood.id === id);

    if (!foundedFastFood) {
      return res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
    }

    fastfood.forEach((item, idx) => {
      if (item.id === id) {
        fastfood.splice(idx, 1);
      }
    });

    write_file("fastfood.json", fastfood);
    res.status(302).redirect("http://localhost:4001/get_all_fastfoods");
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAllFastFoods,
  addFastFood,
  getOneFastFoods,
  updateFastFood,
  deleteFastFood,
};
