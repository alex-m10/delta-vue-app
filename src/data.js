// Данные для таблицы и графика

const parseValue = (value) => {
    if (typeof value === 'string') {
        return parseFloat(value.replace(/\s/g, ''));
    }
    return value;
};

const tableRowsRaw = [
    { name: 'Выручка, руб', monday: '450 000', tuesday: '480 521', wednesday: '520 000', thursday: '510 000', friday: '500 521' },
    { name: 'Наличные', monday: '250 000', tuesday: '300 000', wednesday: '320 000', thursday: '310 000', friday: '300 000' },
    { name: 'Безналичный расчет', monday: '110 000', tuesday: '140 000', wednesday: '90 000', thursday: '100 000', friday: '150 000' },
    { name: 'Кредитные карты', monday: '100 000', tuesday: '100 521', wednesday: '100 000', thursday: '100 000', friday: '100 521' },
    { name: 'Средний чек, руб', monday: '1 000', tuesday: '900', wednesday: '1 200', thursday: '1 050', friday: '1 300' },
    { name: 'Средний гость, руб', monday: '900', tuesday: '800', wednesday: '1 000', thursday: '850', friday: '1 200' },
    { name: 'Удаления из чека (после оплаты), руб', monday: '1 200', tuesday: '1 100', wednesday: '1 100', thursday: '1 050', friday: '1 000' },
    { name: 'Удаления из чека (до оплаты), руб', monday: '1 400', tuesday: '1 300', wednesday: '1 300', thursday: '1 300', friday: '1 300' },
    { name: 'Количество чеков', monday: '30', tuesday: '36', wednesday: '35', thursday: '33', friday: '34' },
    { name: 'Количество гостей', monday: '30', tuesday: '36', wednesday: '35', thursday: '33', friday: '34' }
];

const tableRows = tableRowsRaw.map(row => {
    const mondayValue = parseValue(row.monday);
    const tuesdayValue = parseValue(row.tuesday);

    let percentageChange = 0;
    if (mondayValue !== 0) {
        percentageChange = Math.round(((tuesdayValue - mondayValue) / mondayValue) * 100);
    }

    const chartData = [
        mondayValue,
        tuesdayValue,
        parseValue(row.wednesday),
        parseValue(row.thursday),
        parseValue(row.friday),
    ];
    return {
        ...row,
        tuesdayPercentage: percentageChange,
        chartData
    };
});

export default tableRows;