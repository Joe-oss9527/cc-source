var TC2 = E((RC2) => {
    Object.defineProperty(RC2, "__esModule", {
        value: !0
    });
    RC2.toBase64 = void 0;
    var wf4 = DZ(),
        $f4 = nB(),
        qf4 = (A) => {
            let B;
            if (typeof A === "string") B = $f4.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return wf4.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    RC2.toBase64 = qf4
});