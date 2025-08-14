var nB = E((Dt8, A1A) => {
    var {
        defineProperty: PK1,
        getOwnPropertyDescriptor: Wf9,
        getOwnPropertyNames: Jf9
    } = Object, Xf9 = Object.prototype.hasOwnProperty, Wn1 = (A, B) => PK1(A, "name", {
        value: B,
        configurable: !0
    }), Vf9 = (A, B) => {
        for (var Q in B) PK1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Kf9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Jf9(B))
                if (!Xf9.call(A, D) && D !== Q) PK1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Wf9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cf9 = (A) => Kf9(PK1({}, "__esModule", {
        value: !0
    }), A), oe0 = {};
    Vf9(oe0, {
        fromUtf8: () => ee0,
        toUint8Array: () => Hf9,
        toUtf8: () => zf9
    });
    A1A.exports = Cf9(oe0);
    var te0 = DZ(),
        ee0 = Wn1((A) => {
            let B = te0.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        Hf9 = Wn1((A) => {
            if (typeof A === "string") return ee0(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        zf9 = Wn1((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return te0.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});