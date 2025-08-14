var cGB = E((mGB) => {
    Object.defineProperty(mGB, "__esModule", {
        value: !0
    });
    mGB.fromBase64 = void 0;
    var hb6 = DZ(),
        gb6 = /^[A-Za-z0-9+/]*={0,2}$/,
        ub6 = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!gb6.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = hb6.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    mGB.fromBase64 = ub6
});