import jwt from "jsonwebtoken"

export const createCookieRefreshToken = (res, token) => {
    res.cookie('refresh_token', token, {
        httpOnly: true,
        path: '/'
    })
}

export const createCookieAccessToken = (res, token) => {
    res.setHeader('Authorization', token);
    res.cookie('access_token', token, {
        httpOnly: true,
        path: '/'
    })
}

export const createIdToken = (payload) => {
    return jwt.sign(payload, process.env.ID_TOKEN_SECRET, { expiresIn: '1h' });
};

export const createAccessToken = (payload) => {
    return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
};

export const createRefreshToken = (payload) => {
    return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
};



// TODO Set this in a users route middleware function?
// export const getAllUsers = async (req, res) => {
//     const users = await GetAllUsers(pool);
//     console.log(users)
// }