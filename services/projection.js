
function projectLoanAccounts(rawData) {
  return rawData.map(loan => ({
    loanId: loan.account_id,
    type: loan.loan_category_display,
    tenure: loan.active_tenure_months
  }));
}

module.exports = { projectLoanAccounts };
