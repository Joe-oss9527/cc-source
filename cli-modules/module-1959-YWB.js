var YWB = E((FWB) => {
    Object.defineProperty(FWB, "__esModule", {
        value: !0
    });
    FWB.toBase64 = void 0;
    var eu6 = pk1(),
        Am6 = GWB(),
        Bm6 = (A) => {
            let B;
            if (typeof A === "string") B = Am6.fromUtf8(A);
            else B = A;
            if (typeof B !== "object" || typeof B.byteOffset !== "number" || typeof B.byteLength !== "number") throw new Error("@smithy/util-base64: toBase64 encoder function only accepts string | Uint8Array.");
            return eu6.fromArrayBuffer(B.buffer, B.byteOffset, B.byteLength).toString("base64")
        };
    FWB.toBase64 = Bm6
});