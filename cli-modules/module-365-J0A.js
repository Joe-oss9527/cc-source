var J0A = E((Mt8, W0A) => {
    var {
        defineProperty: vK1,
        getOwnPropertyDescriptor: xh9,
        getOwnPropertyNames: vh9
    } = Object, bh9 = Object.prototype.hasOwnProperty, fh9 = (A, B) => vK1(A, "name", {
        value: B,
        configurable: !0
    }), hh9 = (A, B) => {
        for (var Q in B) vK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, gh9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of vh9(B))
                if (!bh9.call(A, D) && D !== Q) vK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = xh9(B, D)) || Z.enumerable
                })
        }
        return A
    }, uh9 = (A) => gh9(vK1({}, "__esModule", {
        value: !0
    }), A), I0A = {};
    hh9(I0A, {
        buildQueryString: () => Y0A
    });
    W0A.exports = uh9(I0A);
    var Hn1 = F0A();

    function Y0A(A) {
        let B = [];
        for (let Q of Object.keys(A).sort()) {
            let Z = A[Q];
            if (Q = Hn1.escapeUri(Q), Array.isArray(Z))
                for (let D = 0, G = Z.length; D < G; D++) B.push(`${Q}=${Hn1.escapeUri(Z[D])}`);
            else {
                let D = Q;
                if (Z || typeof Z === "string") D += `=${Hn1.escapeUri(Z)}`;
                B.push(D)
            }
        }
        return B.join("&")
    }
    fh9(Y0A, "buildQueryString")
});