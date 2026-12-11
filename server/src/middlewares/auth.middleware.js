const jwt = require("jsonwebtoken")



// here we create a function of repitative code that works a middleware
// jab bhi app middleware create krte hn to is ma next parameter bhi ata ha

// jab request is function ka pass aye gyi, hm is ma aik req.user name ki property add krn gyn.
async function identifyUser(req, res, next){
    // console.log(req.body, req.file) // client side sa file, server pr hm req.file ma recieve krte hn.

    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message: "Token not provided, Unauthorized access"
        })
    }

    //agr token mil gya to iss ma sa hme data niklana ha
    
    let decoded = null;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)// ya wohi same data return kre ga, jo app na token create krte waqt behja tha and ya token ko verify bhi krta ha, on JWT_SECRET agr token wrong hoa to error bhejta ha 
    // console.log(decoded)
    } catch (error) {
        return res.status(401).json({
            message: "User not authorized"
        })
    }

    req.user = decoded  // ab is request ko forward krnne ka lia hm next() ka use krta hn
    next()
}

module.exports = identifyUser