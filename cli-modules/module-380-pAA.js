var pAA = E((cAA) => {
    Object.defineProperty(cAA, "__esModule", {
        value: !0
    });
    cAA.fromBase64 = void 0;
    var fm9 = DZ(),
        hm9 = /^[A-Za-z0-9+/]*={0,2}$/,
        gm9 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!hm9.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = fm9.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    cAA.fromBase64 = gm9
});