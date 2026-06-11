const jwt = require("jsonwebtoken")

const jwtMiddleware = async (req, res, next) => {
    console.log("inisde  jwtMiddleware");

    const token = req.headers["authorization"].split(" ")[1]
    console.log(token);

    if (token) {
        try {
            const jwtResponse = jwt.verify(token, process.env.jwt_password)
            console.log(jwtResponse);  //{ UserId: '69647e5858111fd9d8262408', iat: 1768278439 }

            req.userId=jwtResponse.UserId
            next()

        }
        catch (err) {
            res.status(401).json("authorisation failed..  please Login", err)

        }
    }
    else {
        res.status(401).json("authorisation failed... token is missing")

    }


}
module.exports = jwtMiddleware