const db = require("./db");

async function insertUser() {
    try {
        const sql = `
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
        `;

        const values = [
            "Demo User",
            "demo@example.com",
            "demo_hashed_password"
        ];

        const [result] = await db.query(sql, values);

        console.log("User inserted successfully!");
        console.log("New User ID:", result.insertId);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

insertUser();