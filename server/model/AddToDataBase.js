export const AddUserToDatabase = async ({ id, email, password }, pool) => {
    await pool.query(`INSERT INTO USERS VALUES ('${id}', '${email}', '${password}')`, (err, row, field) => {
        if(err) throw err;
    })
}

export const ModifyUserData = async (payload, pool) => {
    await pool.query(`UPDATE USERS SET ${payload.name} = '${payload.data}' WHERE id ='${payload.id}'`, (err) => {
        if(err) throw err;
    })
}