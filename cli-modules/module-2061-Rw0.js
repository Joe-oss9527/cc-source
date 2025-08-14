var Rw0 = E((e93, H$B) => {
    var i28 = F$B(),
        N11 = w11().Buffer,
        lM = W1("crypto"),
        Y$B = Xw0(),
        I$B = W1("util"),
        n28 = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`,
        dD1 = "secret must be a string or buffer",
        q11 = "key must be a string or a buffer",
        a28 = "key must be a string, a buffer or an object",
        Lw0 = typeof lM.createPublicKey === "function";
    if (Lw0) q11 += " or a KeyObject", dD1 += "or a KeyObject";

    function W$B(A) {
        if (N11.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (!Lw0) throw R$(q11);
        if (typeof A !== "object") throw R$(q11);
        if (typeof A.type !== "string") throw R$(q11);
        if (typeof A.asymmetricKeyType !== "string") throw R$(q11);
        if (typeof A.export !== "function") throw R$(q11)
    }

    function J$B(A) {
        if (N11.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (typeof A === "object") return;
        throw R$(a28)
    }

    function s28(A) {
        if (N11.isBuffer(A)) return;
        if (typeof A === "string") return A;
        if (!Lw0) throw R$(dD1);
        if (typeof A !== "object") throw R$(dD1);
        if (A.type !== "secret") throw R$(dD1);
        if (typeof A.export !== "function") throw R$(dD1)
    }

    function Mw0(A) {
        return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function X$B(A) {
        A = A.toString();
        var B = 4 - A.length % 4;
        if (B !== 4)
            for (var Q = 0; Q < B; ++Q) A += "=";
        return A.replace(/\-/g, "+").replace(/_/g, "/")
    }

    function R$(A) {
        var B = [].slice.call(arguments, 1),
            Q = I$B.format.bind(I$B, A).apply(null, B);
        return new TypeError(Q)
    }

    function r28(A) {
        return N11.isBuffer(A) || typeof A === "string"
    }

    function cD1(A) {
        if (!r28(A)) A = JSON.stringify(A);
        return A
    }

    function V$B(A) {
        return function B(Q, Z) {
            s28(Z), Q = cD1(Q);
            var D = lM.createHmac("sha" + A, Z),
                G = (D.update(Q), D.digest("base64"));
            return Mw0(G)
        }
    }

    function o28(A) {
        return function B(Q, Z, D) {
            var G = V$B(A)(Q, D);
            return i28(N11.from(Z), N11.from(G))
        }
    }

    function K$B(A) {
        return function B(Q, Z) {
            J$B(Z), Q = cD1(Q);
            var D = lM.createSign("RSA-SHA" + A),
                G = (D.update(Q), D.sign(Z, "base64"));
            return Mw0(G)
        }
    }

    function C$B(A) {
        return function B(Q, Z, D) {
            W$B(D), Q = cD1(Q), Z = X$B(Z);
            var G = lM.createVerify("RSA-SHA" + A);
            return G.update(Q), G.verify(D, Z, "base64")
        }
    }

    function t28(A) {
        return function B(Q, Z) {
            J$B(Z), Q = cD1(Q);
            var D = lM.createSign("RSA-SHA" + A),
                G = (D.update(Q), D.sign({
                    key: Z,
                    padding: lM.constants.RSA_PKCS1_PSS_PADDING,
                    saltLength: lM.constants.RSA_PSS_SALTLEN_DIGEST
                }, "base64"));
            return Mw0(G)
        }
    }

    function e28(A) {
        return function B(Q, Z, D) {
            W$B(D), Q = cD1(Q), Z = X$B(Z);
            var G = lM.createVerify("RSA-SHA" + A);
            return G.update(Q), G.verify({
                key: D,
                padding: lM.constants.RSA_PKCS1_PSS_PADDING,
                saltLength: lM.constants.RSA_PSS_SALTLEN_DIGEST
            }, Z, "base64")
        }
    }

    function AB8(A) {
        var B = K$B(A);
        return function Q() {
            var Z = B.apply(null, arguments);
            return Z = Y$B.derToJose(Z, "ES" + A), Z
        }
    }

    function BB8(A) {
        var B = C$B(A);
        return function Q(Z, D, G) {
            D = Y$B.joseToDer(D, "ES" + A).toString("base64");
            var F = B(Z, D, G);
            return F
        }
    }

    function QB8() {
        return function A() {
            return ""
        }
    }

    function ZB8() {
        return function A(B, Q) {
            return Q === ""
        }
    }
    H$B.exports = function A(B) {
        var Q = {
                hs: V$B,
                rs: K$B,
                ps: t28,
                es: AB8,
                none: QB8
            },
            Z = {
                hs: o28,
                rs: C$B,
                ps: e28,
                es: BB8,
                none: ZB8
            },
            D = B.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
        if (!D) throw R$(n28, B);
        var G = (D[1] || D[3]).toLowerCase(),
            F = D[2];
        return {
            sign: Q[G](F),
            verify: Z[G](F)
        }
    }
});