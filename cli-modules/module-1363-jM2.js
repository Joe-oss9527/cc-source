var jM2 = E((UT5, SM2) => {
    var Rs4 = /[|\\{}()[\]^$+*?.-]/g;
    SM2.exports = (A) => {
        if (typeof A !== "string") throw new TypeError("Expected a string");
        return A.replace(Rs4, "\\$&")
    }
});