var OVB = E((O23, RVB) => {
    var {
        defineProperty: $_1,
        getOwnPropertyDescriptor: sl6,
        getOwnPropertyNames: rl6
    } = Object, ol6 = Object.prototype.hasOwnProperty, NE0 = (A, B) => $_1(A, "name", {
        value: B,
        configurable: !0
    }), tl6 = (A, B) => {
        for (var Q in B) $_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, el6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of rl6(B))
                if (!ol6.call(A, D) && D !== Q) $_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = sl6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Ap6 = (A) => el6($_1({}, "__esModule", {
        value: !0
    }), A), NVB = {};
    tl6(NVB, {
        fromUtf8: () => MVB,
        toUint8Array: () => Bp6,
        toUtf8: () => Qp6
    });
    RVB.exports = Ap6(NVB);
    var LVB = qVB(),
        MVB = NE0((A) => {
            let B = LVB.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        Bp6 = NE0((A) => {
            if (typeof A === "string") return MVB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        Qp6 = NE0((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return LVB.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});