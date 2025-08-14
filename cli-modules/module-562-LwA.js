var LwA = E((qwA) => {
    Object.defineProperty(qwA, "__esModule", {
        value: !0
    });
    qwA.toBase64 = void 0;
    var ZUQ = DZ(),
        DUQ = nB(),
        GUQ = (A) => {
            let B;
            if (typeof A === "string") B = DUQ.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return ZUQ.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    qwA.toBase64 = GUQ
});