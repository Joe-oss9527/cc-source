var x9A = E((k9A) => {
    Object.defineProperty(k9A, "__esModule", {
        value: !0
    });
    k9A.toBase64 = void 0;
    var Gp9 = DZ(),
        Fp9 = nB(),
        Ip9 = (A) => {
            let B;
            if (typeof A === "string") B = Fp9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return Gp9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    k9A.toBase64 = Ip9
});