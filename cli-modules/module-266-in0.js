var in0 = E((sp8, pn0) => {
    var dn0 = Np1(),
        cn0 = Lp1(),
        ln0 = mn0();
    pn0.exports = dn0 ? function A(B) {
        return dn0(B)
    } : cn0 ? function A(B) {
        if (!B || typeof B !== "object" && typeof B !== "function") throw new TypeError("getProto: not an object");
        return cn0(B)
    } : ln0 ? function A(B) {
        return ln0(B)
    } : null
});