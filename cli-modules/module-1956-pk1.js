var pk1 = E((rA3, oYB) => {
    var {
        defineProperty: lk1,
        getOwnPropertyDescriptor: _u6,
        getOwnPropertyNames: xu6
    } = Object, vu6 = Object.prototype.hasOwnProperty, sYB = (A, B) => lk1(A, "name", {
        value: B,
        configurable: !0
    }), bu6 = (A, B) => {
        for (var Q in B) lk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fu6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of xu6(B))
                if (!vu6.call(A, D) && D !== Q) lk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = _u6(B, D)) || Z.enumerable
                })
        }
        return A
    }, hu6 = (A) => fu6(lk1({}, "__esModule", {
        value: !0
    }), A), rYB = {};
    bu6(rYB, {
        fromArrayBuffer: () => uu6,
        fromString: () => mu6
    });
    oYB.exports = hu6(rYB);
    var gu6 = aYB(),
        uz0 = W1("buffer"),
        uu6 = sYB((A, B = 0, Q = A.byteLength - B) => {
            if (!gu6.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return uz0.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        mu6 = sYB((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? uz0.Buffer.from(A, B) : uz0.Buffer.from(A)
        }, "fromString")
});