var C22 = E((V22) => {
    Object.defineProperty(V22, "__esModule", {
        value: !0
    });
    V22.fromBase64 = void 0;
    var GW4 = DZ(),
        FW4 = /^[A-Za-z0-9+/]*={0,2}$/,
        IW4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!FW4.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = GW4.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    V22.fromBase64 = IW4
});