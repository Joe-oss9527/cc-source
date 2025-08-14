var zwB = E((CwB) => {
    Object.defineProperty(CwB, "__esModule", {
        value: !0
    });
    CwB.NodeCrypto = void 0;
    var U11 = W1("crypto");
    class KwB {
        async sha256DigestBase64(A) {
            return U11.createHash("sha256").update(A).digest("base64")
        }
        randomBytesBase64(A) {
            return U11.randomBytes(A).toString("base64")
        }
        async verify(A, B, Q) {
            let Z = U11.createVerify("RSA-SHA256");
            return Z.update(B), Z.end(), Z.verify(A, Q, "base64")
        }
        async sign(A, B) {
            let Q = U11.createSign("RSA-SHA256");
            return Q.update(B), Q.end(), Q.sign(A, "base64")
        }
        decodeBase64StringUtf8(A) {
            return Buffer.from(A, "base64").toString("utf-8")
        }
        encodeBase64StringUtf8(A) {
            return Buffer.from(A, "utf-8").toString("base64")
        }
        async sha256DigestHex(A) {
            return U11.createHash("sha256").update(A).digest("hex")
        }
        async signWithHmacSha256(A, B) {
            let Q = typeof A === "string" ? A : rA8(A);
            return sA8(U11.createHmac("sha256", Q).update(B).digest())
        }
    }
    CwB.NodeCrypto = KwB;

    function sA8(A) {
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
    }

    function rA8(A) {
        return Buffer.from(A)
    }
});