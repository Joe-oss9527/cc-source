var azA = E((izA) => {
    Object.defineProperty(izA, "__esModule", {
        value: !0
    });
    izA.toBase64 = void 0;
    var pCQ = DZ(),
        iCQ = nB(),
        nCQ = (A) => {
            let B;
            if (typeof A === "string") B = iCQ.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return pCQ.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    izA.toBase64 = nCQ
});