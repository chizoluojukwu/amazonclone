export const SearchForUser = async ({ email, password }, pool) => {
    // '${email}', '${password}'
    return await pool.query(`SELECT * FROM USERS WHERE email='${email}' AND password='${password}'`)
        .then((rows, err) => {
            if(!rows[0]) return rows[0]
            return {
                id: rows[0].id,
                email: rows[0].email,
                password: rows[0].password
            }
        })
};

export const SearchForEmail = async (email, pool) => {
    return await pool.query(`SELECT * FROM USERS WHERE email='${email}'`)
        .then((row, err) => {
            if (err) throw err;
            return row[0];
        })
};

export const GetAllUsers = async (pool) => {
    return await pool.query(`SELECT email FROM USERS`)
        .then((rows) => {
            if(!rows[0]) return rows[0];
            return rows;
        })        
}

// better function than the top one?
export const GetUser = async (id, pool) => {
    return await pool.query(`SELECT * FROM USERS WHERE id='${id}'`)
        .then((rows) => {
            if(!rows[0]) return rows[0];
            return rows[0];
        })        
}