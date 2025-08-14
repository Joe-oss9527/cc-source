var P6A = E((u15, T6A) => {
    var {
        defineProperty: iC1,
        getOwnPropertyDescriptor: fr9,
        getOwnPropertyNames: hr9
    } = Object, gr9 = Object.prototype.hasOwnProperty, ur9 = (A, B) => iC1(A, "name", {
        value: B,
        configurable: !0
    }), mr9 = (A, B) => {
        for (var Q in B) iC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, dr9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of hr9(B))
                if (!gr9.call(A, D) && D !== Q) iC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = fr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, cr9 = (A) => dr9(iC1({}, "__esModule", {
        value: !0
    }), A), R6A = {};
    mr9(R6A, {
        parseQueryString: () => O6A
    });
    T6A.exports = cr9(R6A);

    function O6A(A) {
        let B = {};
        if (A = A.replace(/^\?/, ""), A)
            for (let Q of A.split("&")) {
                let [Z, D = null] = Q.split("=");
                if (Z = decodeURIComponent(Z), D) D = decodeURIComponent(D);
                if (!(Z in B)) B[Z] = D;
                else if (Array.isArray(B[Z])) B[Z].push(D);
                else B[Z] = [B[Z], D]
            }
        return B
    }
    ur9(O6A, "parseQueryString")
});