const db = require('./backend/config/db');
async function check() {
    const [cols] = await db.execute('SHOW COLUMNS FROM employees');
    console.log("EMPLOYEES:", cols.map(c => c.Field));
    const [cols2] = await db.execute('SHOW COLUMNS FROM users');
    console.log("USERS:", cols2.map(c => c.Field));
    process.exit();
}
check();
