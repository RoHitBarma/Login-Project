import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { User } from "../models/user.model.js";

const registerUser = asyncHandler(async (req, res) => {
    // get user details from frontend
    // validation - not empty field
    // check if user already exists - username 0r email
    // create user object - create entry in db
    // remove password and refresh token field
    // check for user creation
    // return res
    // res.status(200).json({
    //     message : "Ok"
    // })

    const {email, userName, password} = req.body
    console.log("emai: ", email);
    console.log("UserName: ", userName)
    console.log("password: ", password)

    // advanced method by which we can handle in one code
    /* 
    if(
        [userName, email, password].some((field) => field?.trim() === "")
    ){
        throw new ApiError(400, "All field are required.")
    }
    */
    if(userName === ""){
        throw new ApiError(400, "Username is required.")
    }else if(email === ""){
        throw new ApiError(400, "Email is required.")
    }else if(password === ""){
        throw new ApiError(400, "Password is required.")
    }

    // checking is user already exist or not
    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new ApiError(500, "User already exist with this email.")
    }


    // Creating new user
    const user = await User.create({
        userName,
        email,
        password
    })


    // send response
    return res.status(201).json(
        new apiResponse(200, user, "User registered successfully.")
    )
    
})


// -----------------------------LogIn Code---------------------------------
const loginUser = asyncHandler( async(req, res) => {
    // check the user should be signin
    // take password and emial
    // validation not empty
    // check the email and user exist or not
    // check password correct or not
    // remove password and refreah token field
    // create jwt token for user future login
    // return response
    // status message ok user logged in successfully. 

    const {email, password} = req.body
    console.log("Email: ", email);
    console.log("Password: ", password);

    // check all fields are filled
    if(email === ""){
        throw new ApiError(400, "Email isrequired.")
    }else if(password === ""){
        throw new ApiError(400, "Password is required.")
    }

    // check user exist or not
    const user = await User.findOne({ email })
    if(!user){
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    // checking password is correct or not
    const isValidPassword = await user.isPasswordCorrect(password)
    if(!isValidPassword){
        // throw new ApiError(401, "Incorrect Password.")
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }


    // Generate JWT token
    const token = user.generateAccessToken();

    return res.status(201).json(
        new apiResponse(200, {user, token}, "User logged in successfully.")
    )
})


export {registerUser, loginUser}