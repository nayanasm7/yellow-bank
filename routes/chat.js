
const express = require("express");
const router = express.Router();
const { triggerOTP } = require("../services/otpService");
const { getLoanAccounts, getLoanDetails } = require("../services/loanService");
const { projectLoanAccounts } = require("../services/projection");
const retry = require("../utils/retry");
const { isEnglish } = require("../utils/languageCheck");

let session = {};

router.post("/", async (req, res) => {
  const message = req.body.message;

  if (!isEnglish(message)) {
    return res.json({
      text: "I apologize, I can only assist you in English at this time."
    });
  }

  if (
    message.toLowerCase().includes("old number") ||
    message.toLowerCase().includes("different number")
  ) {
    session = {};
    return res.json({ text: "Sure. Please provide your registered phone number." });
  }

  if (message.toLowerCase().includes("loan")) {
    session.intent = "view_loan_details";
    return res.json({ text: "Please provide your registered phone number." });
  }

  if (!session.phone) {
    session.phone = message;
    return res.json({ text: "Please provide your Date of Birth (YYYY-MM-DD)." });
  }

  if (!session.dob) {
    session.dob = message;
    session.otp = triggerOTP();
    return res.json({
      text: `OTP triggered successfully. (Mock OTP: ${session.otp}) Please enter OTP.`
    });
  }

  if (!session.otpVerified) {
    if (message === session.otp) {
      session.otpVerified = true;

      const rawLoans = await retry(() => getLoanAccounts());
      const optimizedLoans = projectLoanAccounts(rawLoans);

      return res.json({
        type: "carousel",
        cards: optimizedLoans.map(loan => ({
          title: loan.type,
          subtitle: `Tenure: ${loan.tenure}`,
          button: {
            label: "Select",
            message: loan.loanId
          }
        }))
      });
    } else {
      return res.json({ text: "Invalid OTP. Please try again." });
    }
  }

  const loanDetails = await retry(() => getLoanDetails(message));

  return res.json({
    type: "quickReplies",
    data: loanDetails,
    actions: [
      {
        label: "Rate our chat",
        message: "csat"
      }
    ]
  });
});

module.exports = router;
