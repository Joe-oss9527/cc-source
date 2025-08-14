var MC2 = E((NC2) => {
    Object.defineProperty(NC2, "__esModule", {
        value: !0
    });
    NC2.fromBase64 = void 0;
    var zf4 = DZ(),
        Ef4 = /^[A-Za-z0-9+/]*={0,2}$/,
        Uf4 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!Ef4.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = zf4.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    NC2.fromBase64 = Uf4
});