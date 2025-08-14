var lKB = E((dKB) => {
    Object.defineProperty(dKB, "__esModule", {
        value: !0
    });
    dKB.toBase64 = void 0;
    var ln6 = DZ(),
        pn6 = nB(),
        in6 = (A) => {
            let B;
            if (typeof A === "string") B = pn6.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return ln6.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    dKB.toBase64 = in6
});