require("dotenv").config({quiet:true});

module.exports={
    port:process.env.PORT || 5000,
    dbUri:process.env.MONGO_URI
};

