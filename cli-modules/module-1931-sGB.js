var sGB = E(($A3, zk1) => {
    var {
        defineProperty: nGB,
        getOwnPropertyDescriptor: lb6,
        getOwnPropertyNames: pb6
    } = Object, ib6 = Object.prototype.hasOwnProperty, Hz0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pb6(B))
                if (!ib6.call(A, D) && D !== Q) nGB(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lb6(B, D)) || Z.enumerable
                })
        }
        return A
    }, aGB = (A, B, Q) => (Hz0(A, B, "default"), Q && Hz0(Q, B, "default")), nb6 = (A) => Hz0(nGB({}, "__esModule", {
        value: !0
    }), A), zz0 = {};
    zk1.exports = nb6(zz0);
    aGB(zz0, cGB(), zk1.exports);
    aGB(zz0, iGB(), zk1.exports)
});