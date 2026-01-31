// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
let totalCalculations = 0; // Estado compartido

function calculateTax(amount, type) {
  if (stryMutAct_9fa48("0")) {
    {}
  } else {
    stryCov_9fa48("0");
    if (stryMutAct_9fa48("3") ? isNaN(amount) && amount < 0 : stryMutAct_9fa48("2") ? false : stryMutAct_9fa48("1") ? true : (stryCov_9fa48("1", "2", "3"), isNaN(amount) || (stryMutAct_9fa48("6") ? amount >= 0 : stryMutAct_9fa48("5") ? amount <= 0 : stryMutAct_9fa48("4") ? false : (stryCov_9fa48("4", "5", "6"), amount < 0)))) return 0;
    stryMutAct_9fa48("7") ? totalCalculations-- : (stryCov_9fa48("7"), totalCalculations++);
    let numericAmount = parseFloat(amount);
    let tax = 0;

    // Lógica de negocio
    if (stryMutAct_9fa48("10") ? type !== 'INDIVIDUAL' : stryMutAct_9fa48("9") ? false : stryMutAct_9fa48("8") ? true : (stryCov_9fa48("8", "9", "10"), type === (stryMutAct_9fa48("11") ? "" : (stryCov_9fa48("11"), 'INDIVIDUAL')))) {
      if (stryMutAct_9fa48("12")) {
        {}
      } else {
        stryCov_9fa48("12");
        tax = stryMutAct_9fa48("13") ? numericAmount / 0.15 : (stryCov_9fa48("13"), numericAmount * 0.15);
      }
    } else if (stryMutAct_9fa48("16") ? type !== 'COMPANY' : stryMutAct_9fa48("15") ? false : stryMutAct_9fa48("14") ? true : (stryCov_9fa48("14", "15", "16"), type === (stryMutAct_9fa48("17") ? "" : (stryCov_9fa48("17"), 'COMPANY')))) {
      if (stryMutAct_9fa48("18")) {
        {}
      } else {
        stryCov_9fa48("18");
        tax = stryMutAct_9fa48("19") ? numericAmount / 0.25 : (stryCov_9fa48("19"), numericAmount * 0.25);
      }
    } else {
      if (stryMutAct_9fa48("20")) {
        {}
      } else {
        stryCov_9fa48("20");
        throw new Error(stryMutAct_9fa48("21") ? "" : (stryCov_9fa48("21"), "Invalid Entity Type"));
      }
    }
    const TAX_THRESHOLD = 50000.01;
    if (stryMutAct_9fa48("25") ? tax <= TAX_THRESHOLD : stryMutAct_9fa48("24") ? tax >= TAX_THRESHOLD : stryMutAct_9fa48("23") ? false : stryMutAct_9fa48("22") ? true : (stryCov_9fa48("22", "23", "24", "25"), tax > TAX_THRESHOLD)) {
      if (stryMutAct_9fa48("26")) {
        {}
      } else {
        stryCov_9fa48("26");
        stryMutAct_9fa48("27") ? tax += 5000 : (stryCov_9fa48("27"), tax -= 5000);
      }
    }
    return parseFloat(tax.toFixed(2));
  }
}
module.exports = stryMutAct_9fa48("28") ? {} : (stryCov_9fa48("28"), {
  calculateTax
});