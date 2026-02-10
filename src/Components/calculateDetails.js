export function calculateDetails(Per, Month, Amount) {
    const newPer = Amount * Per / 100;
    const emi = Amount + newPer;

    const totalAmount = emi + newPer;
    const totalInterest = totalAmount / Month;

    return {
        monthlyEMI: totalInterest,
        totalInterest: newPer,        
    };
}

export function intrest(per , amount){
    const intr = amount* per / 100;

    return intr
}