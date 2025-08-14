var YD1 = E((PA3, lFB) => {
    var {
        defineProperty: Tk1,
        getOwnPropertyDescriptor: Jh6,
        getOwnPropertyNames: Xh6
    } = Object, Vh6 = Object.prototype.hasOwnProperty, Lz0 = (A, B) => Tk1(A, "name", {
        value: B,
        configurable: !0
    }), Kh6 = (A, B) => {
        for (var Q in B) Tk1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Ch6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Xh6(B))
                if (!Vh6.call(A, D) && D !== Q) Tk1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Jh6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Hh6 = (A) => Ch6(Tk1({}, "__esModule", {
        value: !0
    }), A), mFB = {};
    Kh6(mFB, {
        fromUtf8: () => cFB,
        toUint8Array: () => zh6,
        toUtf8: () => Eh6
    });
    lFB.exports = Hh6(mFB);
    var dFB = uFB(),
        cFB = Lz0((A) => {
            let B = dFB.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        zh6 = Lz0((A) => {
            if (typeof A === "string") return cFB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        Eh6 = Lz0((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return dFB.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});