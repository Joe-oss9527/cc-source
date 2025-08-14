var y10 = E((MQ5, TE1) => {
    var {
        defineProperty: dNA,
        getOwnPropertyDescriptor: HNQ,
        getOwnPropertyNames: zNQ
    } = Object, ENQ = Object.prototype.hasOwnProperty, S10 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of zNQ(B))
                if (!ENQ.call(A, D) && D !== Q) dNA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = HNQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, cNA = (A, B, Q) => (S10(A, B, "default"), Q && S10(Q, B, "default")), UNQ = (A) => S10(dNA({}, "__esModule", {
        value: !0
    }), A), j10 = {};
    TE1.exports = UNQ(j10);
    cNA(j10, mNA(), TE1.exports);
    cNA(j10, P10(), TE1.exports)
});