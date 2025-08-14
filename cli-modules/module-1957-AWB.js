var AWB = E((tYB) => {
    Object.defineProperty(tYB, "__esModule", {
        value: !0
    });
    tYB.fromBase64 = void 0;
    var du6 = pk1(),
        cu6 = /^[A-Za-z0-9+/]*={0,2}$/,
        lu6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!cu6.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = du6.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    tYB.fromBase64 = lu6
});