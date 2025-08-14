var iGB = E((lGB) => {
    Object.defineProperty(lGB, "__esModule", {
        value: !0
    });
    lGB.toBase64 = void 0;
    var mb6 = DZ(),
        db6 = nB(),
        cb6 = (A) => {
            let B;
            if (typeof A === "string") B = db6.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return mb6.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    lGB.toBase64 = cb6
});