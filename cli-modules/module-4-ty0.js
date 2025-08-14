var ty0 = E((eh8, qm1) => {
    var oy0 = (A = {}) => {
        let B = A.env || process.env;
        if ((A.platform || process.platform) !== "win32") return "PATH";
        return Object.keys(B).reverse().find((Z) => Z.toUpperCase() === "PATH") || "Path"
    };
    qm1.exports = oy0;
    qm1.exports.default = oy0
});