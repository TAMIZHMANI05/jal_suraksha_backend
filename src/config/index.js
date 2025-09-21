require("dotenv").config({quiet:true});

module.exports={
    port:process.env.PORT || 5000,
    dbUri:process.env.MONGO_URI,
    jwt_secret:process.env.JWT_SECRET,
    jwt_exp:process.env.JWT_EXP
};

