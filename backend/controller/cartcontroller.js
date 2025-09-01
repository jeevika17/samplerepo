const userModel = require('../model/usermodel');
const productModel = require('../model/productmodel');


const getCart = async (req, res) => {
  try {
    const { userId } = req.params; 
    const user = await User.findById(userId).populate("cart.product");

    if (!user || user.cart.length === 0) {
      return res.status(200).json({ cart: [], totalOrderValue: 0 });
    }

    const totalOrderValue = user.cart.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);

    res.status(200).json({
      cart: user.cart,
      totalOrderValue,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const addToCart = async (req,res) =>{
    try{
    const { userid,productid,quantity } = req.body;
    const user = userModel.findById({userid});
    const product = productModel.findById({productid});
    if(!user || !product){
        res.status(404).send({ message:"user or product not found" });
    }
    const itemIndex = user.cart.findIndex(item => item.product.toString() === productid);
    if(itemIndex >-1){
        user.cart[itemIndex].quantity += quantity;
        user.cart[itemIndex].total = user.cart[itemIndex].quantity * product.price;
    }
    else{
        user.cart.push({
        product:productid,
        quantity,
        total:quantity * product.price
    })
    }
    await user.save();

    return res.status(200).send({ message: "added to cart" });
    }
    catch(err){
        res.status(400).send({ message: err.message});
    }
}

const decrementQuantity = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);

    const itemIndex = user.cart.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
      if (user.cart[itemIndex].quantity > 1) {
        user.cart[itemIndex].quantity -= 1;
      } else {
        user.cart.splice(itemIndex, 1);
      }
    } else {
      return res.status(404).json({ message: "Product not in cart" });
    }

    await user.save();
    res.status(200).json({ message: "Quantity updated", cart: user.cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);

    user.cart = user.cart.filter(item => item.product.toString() !== productId);

    await user.save();
    res.status(200).json({ message: "Product removed from cart", cart: user.cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addToCart,removeFromCart,decrementQuantity,getCart };