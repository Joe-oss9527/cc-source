var a0A = E((vt8, n0A) => {
    var {
        defineProperty: uK1,
        getOwnPropertyDescriptor: gg9,
        getOwnPropertyNames: ug9
    } = Object, mg9 = Object.prototype.hasOwnProperty, dg9 = (A, B) => uK1(A, "name", {
        value: B,
        configurable: !0
    }), cg9 = (A, B) => {
        for (var Q in B) uK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lg9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ug9(B))
                if (!mg9.call(A, D) && D !== Q) uK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = gg9(B, D)) || Z.enumerable
                })
        }
        return A
    }, pg9 = (A) => lg9(uK1({}, "__esModule", {
        value: !0
    }), A), p0A = {};
    cg9(p0A, {
        buildQueryString: () => i0A
    });
    n0A.exports = pg9(p0A);
    var $n1 = l0A();

    function i0A(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = $n1.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${$n1.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${$n1.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    dg9(i0A, "buildQueryString")
});