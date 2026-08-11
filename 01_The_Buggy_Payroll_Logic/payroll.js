async function processPayroll(empId, baseSalary, otHours) {

    const sso = baseSalary * 0.05;

    const otRate = (baseSalary / 30 / 8) * 1.5;

    const gross = baseSalary + (otHours * otRate);

    const net = gross - sso;

    await db.query(`UPDATE salaries SET balance = balance + ${net}

                    WHERE emp_id = ${empId}`);

    return net;

}