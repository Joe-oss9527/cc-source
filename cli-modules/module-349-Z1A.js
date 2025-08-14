var Z1A = E((B1A) => {
    Object.defineProperty(B1A, "__esModule", {
        value: !0
    });
    B1A.toBase64 = void 0;
    var Ef9 = DZ(),
        Uf9 = nB(),
        wf9 = (A) => {
            let B;
            if (typeof A === "string") B = Uf9.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return Ef9.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    B1A.toBase64 = wf9
});