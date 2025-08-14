var Ow0 = E((AQ3, z$B) => {
    var DB8 = W1("buffer").Buffer;
    z$B.exports = function A(B) {
        if (typeof B === "string") return B;
        if (typeof B === "number" || DB8.isBuffer(B)) return B.toString();
        return JSON.stringify(B)
    }
});