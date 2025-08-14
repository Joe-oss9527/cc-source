var GWB = E((tA3, DWB) => {
    var {
        defineProperty: ik1,
        getOwnPropertyDescriptor: pu6,
        getOwnPropertyNames: iu6
    } = Object, nu6 = Object.prototype.hasOwnProperty, mz0 = (A, B) => ik1(A, "name", {
        value: B,
        configurable: !0
    }), au6 = (A, B) => {
        for (var Q in B) ik1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, su6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iu6(B))
                if (!nu6.call(A, D) && D !== Q) ik1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pu6(B, D)) || Z.enumerable
                })
        }
        return A
    }, ru6 = (A) => su6(ik1({}, "__esModule", {
        value: !0
    }), A), BWB = {};
    au6(BWB, {
        fromUtf8: () => ZWB,
        toUint8Array: () => ou6,
        toUtf8: () => tu6
    });
    DWB.exports = ru6(BWB);
    var QWB = pk1(),
        ZWB = mz0((A) => {
            let B = QWB.fromString(A, "utf8");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength / Uint8Array.BYTES_PER_ELEMENT)
        }, "fromUtf8"),
        ou6 = mz0((A) => {
            if (typeof A === "string") return ZWB(A);
            if (ArrayBuffer.isView(A)) return new Uint8Array(A.buffer, A.byteOffset, A.byteLength / Uint8Array.BYTES_PER_ELEMENT);
            return new Uint8Array(A)
        }, "toUint8Array"),
        tu6 = mz0((A) => {
            if (typeof A === "string") return A;
            if (typeof A !== "object" || typeof A.byteOffset !== "number" || typeof A.byteLength !== "number") throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
            return QWB.fromArrayBuffer(A.buffer, A.byteOffset, A.byteLength).toString("utf8")
        }, "toUtf8")
});