var mKB = E((gKB) => {
    Object.defineProperty(gKB, "__esModule", {
        value: !0
    });
    gKB.fromBase64 = void 0;
    var mn6 = DZ(),
        dn6 = /^[A-Za-z0-9+/]*={0,2}$/,
        cn6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!dn6.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = mn6.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    gKB.fromBase64 = cn6
});