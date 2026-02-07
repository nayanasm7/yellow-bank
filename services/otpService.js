
const OTP_VALUES = ["1234", "5678", "7889", "1209"];

function triggerOTP() {
  const randomOtp = OTP_VALUES[Math.floor(Math.random() * OTP_VALUES.length)];
  return randomOtp;
}

module.exports = { triggerOTP };
