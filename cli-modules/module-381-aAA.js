var aAA = E((iAA) => {
    Object.defineProperty(iAA, "__esModule", {
        value: !0
    });
    iAA.toBase64 = void 0;
    var um9 = DZ(),
        mm9 = nB(),
        dm9 = (A) => {
            let B;
            if (typeof A === "string") B = mm9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return um9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    iAA.toBase64 = dm9
});