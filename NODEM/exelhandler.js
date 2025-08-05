const ExcelJS = require('exceljs');

const calculateBonus = (salary) => {
  const numericSalary = Number(salary);
  if (isNaN(numericSalary)) {
    return { bonusPercentage: null, amountBonus: null };
  }

  if (numericSalary < 50000) {
    return { bonusPercentage: 5, amountBonus: numericSalary * 0.05 };
  } else if (numericSalary <= 100000) {
    return { bonusPercentage: 7, amountBonus: numericSalary * 0.07 };
  } else {
    return { bonusPercentage: 10, amountBonus: numericSalary * 0.10 };
  }
};

(async () => {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile('employee_data.xlsx');
  const sheet = workbook.worksheets[0];

  const results = [];

  sheet.eachRow((row, index) => {
    if (index === 1) return; // skip header

    const employeeId = row.getCell(1).value;
    const annualSalary = row.getCell(2).value;

    const { bonusPercentage, amountBonus } = calculateBonus(annualSalary);

    results.push({
      employeeId,
      annualSalary,
      bonusPercentage,
      amountBonus: Math.round(amountBonus * 100) / 100
    });
  });

  console.log(results);
  })();
