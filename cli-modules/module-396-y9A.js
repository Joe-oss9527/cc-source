var y9A = E((S9A) => {
    Object.defineProperty(S9A, "__esModule", {
        value: !0
    });
    S9A.fromBase64 = void 0;
    var Qp9 = DZ(),
        Zp9 = /^[A-Za-z0-9+/]*={0,2}$/,
        Dp9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!Zp9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = Qp9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    S9A.fromBase64 = Dp9
});