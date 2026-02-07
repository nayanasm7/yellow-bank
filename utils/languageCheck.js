
function isEnglish(text) {
  return /^[\x00-\x7F]*$/.test(text);
}

module.exports = { isEnglish };
