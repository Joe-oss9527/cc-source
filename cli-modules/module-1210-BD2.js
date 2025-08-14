var BD2 = E((eZ2) => {
    Object.defineProperty(eZ2, "__esModule", {
        value: !0
    });
    eZ2.fromBase64 = void 0;
    var bN4 = DZ(),
        fN4 = /^[A-Za-z0-9+/]*={0,2}$/,
        hN4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!fN4.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = bN4.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    eZ2.fromBase64 = hN4
});