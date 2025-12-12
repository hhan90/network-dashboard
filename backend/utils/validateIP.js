function validateIP(ip) {
  const regex = /^(25[0-5]|2[0-4]\d|1\d\d|\d\d?)(\.(25[0-5]|2[0-4]\d|1\d\d|\d\d?)){3}$/;
  return regex.test(ip);
}

module.exports = validateIP;

/* 25[0-5] → matches 250–255

2[0-4]\d → matches 200–249

1\d\d → matches 100–199

\d\d? → matches 0–99

(\. … ){3} → ensures there are 3 more groups separated by dots, completing the 4-part IPv4 format.

^ and $ → enforce that the entire string must match, nothing extra. 
*/