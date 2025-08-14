var pzA = E((czA) => {
    Object.defineProperty(czA, "__esModule", {
        value: !0
    });
    czA.fromBase64 = void 0;
    var dCQ = DZ(),
        cCQ = /^[A-Za-z0-9+/]*={0,2}$/,
        lCQ = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!cCQ.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = dCQ.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    czA.fromBase64 = lCQ
});