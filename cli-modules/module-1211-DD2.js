var DD2 = E((QD2) => {
    Object.defineProperty(QD2, "__esModule", {
        value: !0
    });
    QD2.toBase64 = void 0;
    var gN4 = DZ(),
        uN4 = nB(),
        mN4 = (A) => {
            let B;
            if (typeof A === "string") B = uN4.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return gN4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    QD2.toBase64 = mN4
});