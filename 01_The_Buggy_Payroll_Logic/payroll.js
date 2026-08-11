import Big from 'big.js';

async function processPayroll(empId, baseSalary, otHours) {
    const conn = await db.getConnection();

    try {
        await conn.beginTransaction();

        const [rows] = await conn.query(
            `SELECT balance FROM salaries WHERE emp_id = ? FOR UPDATE`,
            [empId]
        );

        if (rows.length === 0) {
            throw new Error('Employee not found');
        }

        const salary = new Big(baseSalary.toString());

        const hours = new Big(otHours.toString());

        const sso = salary.times('0.05');

        const otRate = salary .div('30') .div('8').times('1.5');

        const gross = salary.plus(
            hours.times(otRate)
        );

        const net = gross.minus(sso);

        await conn.query(
            `UPDATE salaries SET balance = balance + ? WHERE emp_id = ?`,
            [net.toFixed(2), empId]
        );

        await conn.commit();

        return net.toFixed(2);

    } catch (error) {
        await conn.rollback();
        throw error;

    } finally {
        conn.release();
    }
}

const employee = {
    id: 1,
    baseSalary: 45001,
    otHours: 4
};

console.log(
    await processPayroll(
        employee.id,
        employee.baseSalary,
        employee.otHours
    )
);