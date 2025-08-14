var re0 = E((ae0) => {
    Object.defineProperty(ae0, "__esModule", {
        value: !0
    });
    ae0.fromBase64 = void 0;
    var Ff9 = DZ(),
        If9 = /^[A-Za-z0-9+/]*={0,2}$/,
        Yf9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!If9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = Ff9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    ae0.fromBase64 = Yf9
});