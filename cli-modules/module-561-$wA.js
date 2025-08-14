var $wA = E((UwA) => {
    Object.defineProperty(UwA, "__esModule", {
        value: !0
    });
    UwA.fromBase64 = void 0;
    var AUQ = DZ(),
        BUQ = /^[A-Za-z0-9+/]*={0,2}$/,
        QUQ = (A) => {
            if (A.length * 3 % 4 !== 0) throw new TypeError("Incorrect padding on base64 string.");
            if (!BUQ.exec(A)) throw new TypeError("Invalid base64 string.");
            let B = AUQ.fromString(A, "base64");
            return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
        };
    UwA.fromBase64 = QUQ
});