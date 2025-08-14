var qn0 = E((hp8, $n0) => {
    var wn0 = typeof Symbol !== "undefined" && Symbol,
        sT9 = qp1();
    $n0.exports = function A() {
        if (typeof wn0 !== "function") return !1;
        if (typeof Symbol !== "function") return !1;
        if (typeof wn0("foo") !== "symbol") return !1;
        if (typeof Symbol("bar") !== "symbol") return !1;
        return sT9()
    }
});