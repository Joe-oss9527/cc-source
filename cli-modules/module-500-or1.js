var or1 = E((PA5, yH1) => {
    var {
        defineProperty: WFA,
        getOwnPropertyDescriptor: U6Q,
        getOwnPropertyNames: w6Q
    } = Object, $6Q = Object.prototype.hasOwnProperty, sr1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of w6Q(B))
                if (!$6Q.call(A, D) && D !== Q) WFA(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = U6Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, JFA = (A, B, Q) => (sr1(A, B, "default"), Q && sr1(Q, B, "default")), q6Q = (A) => sr1(WFA({}, "__esModule", {
        value: !0
    }), A), rr1 = {};
    yH1.exports = q6Q(rr1);
    JFA(rr1, YFA(), yH1.exports);
    JFA(rr1, ar1(), yH1.exports)
});