var VwB = E((JwB) => {
    Object.defineProperty(JwB, "__esModule", {
        value: !0
    });
    JwB.BrowserCrypto = void 0;
    var z11 = VK0(),
        aA8 = E11();
    class kx1 {
        constructor() {
            if (typeof window === "undefined" || window.crypto === void 0 || window.crypto.subtle === void 0) throw new Error("SubtleCrypto not found. Make sure it's an https:// website.")
        }
        async sha256DigestBase64(A) {
            let B = new TextEncoder().encode(A),
                Q = await window.crypto.subtle.digest("SHA-256", B);
            return z11.fromByteArray(new Uint8Array(Q))
        }
        randomBytesBase64(A) {
            let B = new Uint8Array(A);
            return window.crypto.getRandomValues(B), z11.fromByteArray(B)
        }
        static padBase64(A) {
            while (A.length % 4 !== 0) A += "=";
            return A
        }
        async verify(A, B, Q) {
            let Z = {
                    name: "RSASSA-PKCS1-v1_5",
                    hash: {
                        name: "SHA-256"
                    }
                },
                D = new TextEncoder().encode(B),
                G = z11.toByteArray(kx1.padBase64(Q)),
                F = await window.crypto.subtle.importKey("jwk", A, Z, !0, ["verify"]);
            return await window.crypto.subtle.verify(Z, F, G, D)
        }
        async sign(A, B) {
            let Q = {
                    name: "RSASSA-PKCS1-v1_5",
                    hash: {
                        name: "SHA-256"
                    }
                },
                Z = new TextEncoder().encode(B),
                D = await window.crypto.subtle.importKey("jwk", A, Q, !0, ["sign"]),
                G = await window.crypto.subtle.sign(Q, D, Z);
            return z11.fromByteArray(new Uint8Array(G))
        }
        decodeBase64StringUtf8(A) {
            let B = z11.toByteArray(kx1.padBase64(A));
            return new TextDecoder().decode(B)
        }
        encodeBase64StringUtf8(A) {
            let B = new TextEncoder().encode(A);
            return z11.fromByteArray(B)
        }
        async sha256DigestHex(A) {
            let B = new TextEncoder().encode(A),
                Q = await window.crypto.subtle.digest("SHA-256", B);
            return aA8.fromArrayBufferToHex(Q)
        }
        async signWithHmacSha256(A, B) {
            let Q = typeof A === "string" ? A : String.fromCharCode(...new Uint16Array(A)),
                Z = new TextEncoder,
                D = await window.crypto.subtle.importKey("raw", Z.encode(Q), {
                    name: "HMAC",
                    hash: {
                        name: "SHA-256"
                    }
                }, !1, ["sign"]);
            return window.crypto.subtle.sign("HMAC", D, Z.encode(B))
        }
    }
    JwB.BrowserCrypto = kx1
});