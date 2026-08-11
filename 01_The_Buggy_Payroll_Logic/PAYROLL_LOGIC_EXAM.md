ข้อ 1: The Buggy Payroll Logic (15 คะแนน)

จงวิเคราะห์ Code (Node.js) ต่อไปนี้ที่ใช้คำนวณเงินเดือนและ OT:

async function processPayroll(empId, baseSalary, otHours) {

    const sso = baseSalary * 0.05;

    const otRate = (baseSalary / 30 / 8) * 1.5;

    const gross = baseSalary + (otHours * otRate);

    const net = gross - sso;

    await db.query(`UPDATE salaries SET balance = balance + ${net}

                    WHERE emp_id = ${empId}`);

    return net;

}

ระบุจุดผิดพลาดร้ายแรง 3 จุด พร้อมเขียน Code ที่แก้ไขแล้ว โดยคำนึงถึง:

Floating Point — ทศนิยมเพี้ยนในเรื่องเงิน
SQL Injection
Race Condition เมื่อมีการรัน processPayroll() พร้อมกัน

