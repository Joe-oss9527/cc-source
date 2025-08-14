var Lh1 = E((Tj3, gfB) => {
    var ud = j4();
    KU();
    j8();
    var Sw8 = gfB.exports = ud.pss = ud.pss || {};
    Sw8.create = function(A) {
        if (arguments.length === 3) A = {
            md: arguments[0],
            mgf: arguments[1],
            saltLength: arguments[2]
        };
        var {
            md: B,
            mgf: Q
        } = A, Z = B.digestLength, D = A.salt || null;
        if (typeof D === "string") D = ud.util.createBuffer(D);
        var G;
        if ("saltLength" in A) G = A.saltLength;
        else if (D !== null) G = D.length();
        else throw new Error("Salt length not specified or specific salt not given.");
        if (D !== null && D.length() !== G) throw new Error("Given salt length does not match length of given salt.");
        var F = A.prng || ud.random,
            I = {};
        return I.encode = function(Y, W) {
            var J, X = W - 1,
                V = Math.ceil(X / 8),
                K = Y.digest().getBytes();
            if (V < Z + G + 2) throw new Error("Message is too long to encrypt.");
            var C;
            if (D === null) C = F.getBytesSync(G);
            else C = D.bytes();
            var H = new ud.util.ByteBuffer;
            H.fillWithByte(0, 8), H.putBytes(K), H.putBytes(C), B.start(), B.update(H.getBytes());
            var z = B.digest().getBytes(),
                $ = new ud.util.ByteBuffer;
            $.fillWithByte(0, V - G - Z - 2), $.putByte(1), $.putBytes(C);
            var L = $.getBytes(),
                N = V - Z - 1,
                R = Q.generate(z, N),
                O = "";
            for (J = 0; J < N; J++) O += String.fromCharCode(L.charCodeAt(J) ^ R.charCodeAt(J));
            var P = 65280 >> 8 * V - X & 255;
            return O = String.fromCharCode(O.charCodeAt(0) & ~P) + O.substr(1), O + z + String.fromCharCode(188)
        }, I.verify = function(Y, W, J) {
            var X, V = J - 1,
                K = Math.ceil(V / 8);
            if (W = W.substr(-K), K < Z + G + 2) throw new Error("Inconsistent parameters to PSS signature verification.");
            if (W.charCodeAt(K - 1) !== 188) throw new Error("Encoded message does not end in 0xBC.");
            var C = K - Z - 1,
                H = W.substr(0, C),
                z = W.substr(C, Z),
                $ = 65280 >> 8 * K - V & 255;
            if ((H.charCodeAt(0) & $) !== 0) throw new Error("Bits beyond keysize not zero as expected.");
            var L = Q.generate(z, C),
                N = "";
            for (X = 0; X < C; X++) N += String.fromCharCode(H.charCodeAt(X) ^ L.charCodeAt(X));
            N = String.fromCharCode(N.charCodeAt(0) & ~$) + N.substr(1);
            var R = K - Z - G - 2;
            for (X = 0; X < R; X++)
                if (N.charCodeAt(X) !== 0) throw new Error("Leftmost octets not zero as expected");
            if (N.charCodeAt(R) !== 1) throw new Error("Inconsistent PSS signature, 0x01 marker not found");
            var O = N.substr(-G),
                P = new ud.util.ByteBuffer;
            P.fillWithByte(0, 8), P.putBytes(Y), P.putBytes(O), B.start(), B.update(P.getBytes());
            var j = B.digest().getBytes();
            return z === j
        }, I
    }
});