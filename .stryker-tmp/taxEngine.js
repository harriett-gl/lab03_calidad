let totalCalculations = 0; // Estado compartido

function calculateTax(amount, type) {
    if (isNaN(amount) || amount < 0) return 0;

    totalCalculations++;
    let numericAmount = parseFloat(amount);
    let tax = 0;

    // Lógica de negocio
    if (type === 'INDIVIDUAL') {
        tax = numericAmount * 0.15;
    } else if (type === 'COMPANY') {
        tax = numericAmount * 0.25;
    } else {
        throw new Error("Invalid Entity Type");
    }

    const TAX_THRESHOLD = 50000.01;
    if (tax > TAX_THRESHOLD) {
        tax -= 5000;
    }

    return parseFloat(tax.toFixed(2));
}

module.exports = { calculateTax };
