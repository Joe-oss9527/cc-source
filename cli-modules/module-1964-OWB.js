var OWB = E((D23, RWB) => {
    var {
        defineProperty: ok1,
        getOwnPropertyDescriptor: Sm6,
        getOwnPropertyNames: jm6
    } = Object, ym6 = Object.prototype.hasOwnProperty, az0 = (A, B) => ok1(A, "name", {
        value: B,
        configurable: !0
    }), km6 = (A, B) => {
        for (var Q in B) ok1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _m6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of jm6(B))
                if (!ym6.call(A, D) && D !== Q) ok1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Sm6(B, D)) || Z.enumerable
                })
        }
        return A
    }, xm6 = (A) => _m6(ok1({}, "__esModule", {
        value: !0
    }), A), NWB = {};
    km6(NWB, {
        fromUtf8: () => MWB,
        toUint8Array: () => vm6,
        toUtf8: () => bm6
    });
    RWB.exports = xm6(NWB);
    var LWB = nz0(),
        MWB = az0((A) => {
            let B = LWB.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        vm6 = az0((A) => {
            if (typeof A === "string") return MWB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        bm6 = az0((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return LWB.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});