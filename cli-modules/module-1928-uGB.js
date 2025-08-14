var uGB = E((EA3, gGB) => {
    var {
        defineProperty: Hk1,
        getOwnPropertyDescriptor: yb6,
        getOwnPropertyNames: kb6
    } = Object, _b6 = Object.prototype.hasOwnProperty, xb6 = (A, B) => Hk1(A, "name", {
        value: B,
        configurable: !0
    }), vb6 = (A, B) => {
        for (var Q in B) Hk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, bb6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of kb6(B))
                if (!_b6.call(A, D) && D !== Q) Hk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = yb6(B, D)) || Z.enumerable
                })
        }
        return A
    }, fb6 = (A) => bb6(Hk1({}, "__esModule", {
        value: !0
    }), A), fGB = {};
    vb6(fGB, {
        buildQueryString: () => hGB
    });
    gGB.exports = fb6(fGB);
    var Cz0 = bGB();

    function hGB(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = Cz0.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${Cz0.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${Cz0.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    xb6(hGB, "buildQueryString")
});