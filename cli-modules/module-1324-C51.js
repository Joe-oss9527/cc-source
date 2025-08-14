var C51 = E((ZN5, IR1) => {
    var {
        defineProperty: gw2,
        getOwnPropertyDescriptor: Yl4,
        getOwnPropertyNames: Wl4
    } = Object, Jl4 = Object.prototype.hasOwnProperty, XG0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Wl4(B))
                if (!Jl4.call(A, D) && D !== Q) gw2(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Yl4(B, D)) || Z.enumerable
                })
        }
        return A
    }, uw2 = (A, B, Q) => (XG0(A, B, "default"), Q && XG0(Q, B, "default")), Xl4 = (A) => XG0(gw2({}, "__esModule", {
        value: !0
    }), A), VG0 = {};
    IR1.exports = Xl4(VG0);
    uw2(VG0, hw2(), IR1.exports);
    uw2(VG0, JG0(), IR1.exports)
});