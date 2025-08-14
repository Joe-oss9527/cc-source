var nz0 = E((Z23, qWB) => {
    var {
        defineProperty: rk1,
        getOwnPropertyDescriptor: $m6,
        getOwnPropertyNames: qm6
    } = Object, Nm6 = Object.prototype.hasOwnProperty, wWB = (A, B) => rk1(A, "name", {
        value: B,
        configurable: !0
    }), Lm6 = (A, B) => {
        for (var Q in B) rk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Mm6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qm6(B))
                if (!Nm6.call(A, D) && D !== Q) rk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $m6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Rm6 = (A) => Mm6(rk1({}, "__esModule", {
        value: !0
    }), A), $WB = {};
    Lm6($WB, {
        fromArrayBuffer: () => Tm6,
        fromString: () => Pm6
    });
    qWB.exports = Rm6($WB);
    var Om6 = UWB(),
        iz0 = W1("buffer"),
        Tm6 = wWB((A, B = 0, Q = A.byteLength - B) => {
            if (!Om6.isArrayBuffer(A)) throw new TypeError(`The "input" argument must be ArrayBuffer. Received type ${typeof A} (${A})`);
            return iz0.Buffer.from(A, B, Q)
        }, "fromArrayBuffer"),
        Pm6 = wWB((A, B) => {
            if (typeof A !== "string") throw new TypeError(`The "input" argument must be of type string. Received type ${typeof A} (${A})`);
            return B ? iz0.Buffer.from(A, B) : iz0.Buffer.from(A)
        }, "fromString")
});