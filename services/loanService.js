
function getLoanAccounts() {
  return [
    {
      account_id: "L-1001",
      loan_category_display: "Home Loan",
      active_tenure_months: "180",
      internal_code: "YB-HL-001",
      audit_id: "AUD-1223",
      branch_code: "MUM-01",
      metadata_1: "extra",
      metadata_2: "extra"
    },
    {
      account_id: "L-2002",
      loan_category_display: "Car Loan",
      active_tenure_months: "60",
      internal_code: "YB-CL-001",
      audit_id: "AUD-3322",
      branch_code: "DEL-02",
      metadata_1: "extra",
      metadata_2: "extra"
    }
  ];
}

function getLoanDetails(loanId) {
  return {
    loanId,
    tenure: "5 Years",
    interest_rate: "8.5%",
    principal_pending: "₹4,50,000",
    interest_pending: "₹35,000",
    nominee: "John Doe"
  };
}

module.exports = { getLoanAccounts, getLoanDetails };
