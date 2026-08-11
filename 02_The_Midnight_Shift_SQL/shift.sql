SELECT
    emp_id,
    clock_in,
    IF(clock_in > '2026-03-19 00:05:00', 1, 0) AS is_late
FROM attendance
WHERE clock_in >= '2026-03-18 23:55:00'
  AND clock_in <  '2026-03-19 08:00:00'
HAVING is_late = 1
ORDER BY clock_in;