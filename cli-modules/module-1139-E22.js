var E22 = E((H22) => {
    Object.defineProperty(H22, "__esModule", {
        value: !0
    });
    H22.toBase64 = void 0;
    var YW4 = DZ(),
        WW4 = nB(),
        JW4 = (A) => {
            let B;
            if (typeof A === "string") B = WW4.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return YW4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    H22.toBase64 = JW4
});