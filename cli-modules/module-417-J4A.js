var J4A = E((L15, W4A) => {
    var {
        defineProperty: _C1,
        getOwnPropertyDescriptor: Ma9,
        getOwnPropertyNames: Ra9
    } = Object, Oa9 = Object.prototype.hasOwnProperty, F4A = (A, B) => _C1(A, "name", {
        value: B,
        configurable: !0
    }), Ta9 = (A, B) => {
        for (var Q in B) _C1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Pa9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Ra9(B))
                if (!Oa9.call(A, D) && D !== Q) _C1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Ma9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Sa9 = (A) => Pa9(_C1({}, "__esModule", {
        value: !0
    }), A), I4A = {};
    Ta9(I4A, {
        SelectorType: () => Y4A,
        booleanSelector: () => ja9,
        numberSelector: () => ya9
    });
    W4A.exports = Sa9(I4A);
    var ja9 = F4A((A, B, Q) => {
            if (!(B in A)) return;
            if (A[B] === "true") return !0;
            if (A[B] === "false") return !1;
            throw new Error(`Cannot load ${Q} "${B}". Expected "true" or "false", got ${A[B]}.`)
        }, "booleanSelector"),
        ya9 = F4A((A, B, Q) => {
            if (!(B in A)) return;
            let Z = parseInt(A[B], 10);
            if (Number.isNaN(Z)) throw new TypeError(`Cannot load ${Q} '${B}'. Expected number, got '${A[B]}'.`);
            return Z
        }, "numberSelector"),
        Y4A = ((A) => {
            return A.ENV = "env", A.CONFIG = "shared config entry", A
        })(Y4A || {})
});