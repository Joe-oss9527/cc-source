var HY = E((_e8, P9A) => {
    var {
        defineProperty: NC1,
        getOwnPropertyDescriptor: al9,
        getOwnPropertyNames: sl9
    } = Object, rl9 = Object.prototype.hasOwnProperty, ol9 = (A, B) => NC1(A, "name", {
        value: B,
        configurable: !0
    }), tl9 = (A, B) => {
        for (var Q in B) NC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, el9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sl9(B))
                if (!rl9.call(A, D) && D !== Q) NC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = al9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ap9 = (A) => el9(NC1({}, "__esModule", {
        value: !0
    }), A), T9A = {};
    tl9(T9A, {
        calculateBodyLength: () => Bp9
    });
    P9A.exports = Ap9(T9A);
    var O9A = typeof TextEncoder == "function" ? new TextEncoder : null,
        Bp9 = ol9((A) => {
            if (typeof A === "string") {
                if (O9A) return O9A.encode(A).byteLength;
                let B = A.length;
                for (let Q = B - 1; Q >= 0; Q--) {
                    let Z = A.charCodeAt(Q);
                    if (Z > 127 && Z <= 2047) B++;
                    else if (Z > 2047 && Z <= 65535) B += 2;
                    if (Z >= 56320 && Z <= 57343) Q--
                }
                return B
            } else if (typeof A.byteLength === "number") return A.byteLength;
            else if (typeof A.size === "number") return A.size;
            throw new Error(`Body Length computation failed for ${A}`)
        }, "calculateBodyLength")
});