var aR0 = E((jj3, nfB) => {
    var Xb = j4();
    o$();
    Ib();
    mR0();
    vd();
    zh1();
    iR0();
    Lh1();
    QI1();
    j8();
    Oh1();
    var nR0 = Xb.asn1,
        r01 = nfB.exports = Xb.pki = Xb.pki || {};
    r01.pemToDer = function(A) {
        var B = Xb.pem.decode(A)[0];
        if (B.procType && B.procType.type === "ENCRYPTED") throw new Error("Could not convert PEM to DER; PEM is encrypted.");
        return Xb.util.createBuffer(B.body)
    };
    r01.privateKeyFromPem = function(A) {
        var B = Xb.pem.decode(A)[0];
        if (B.type !== "PRIVATE KEY" && B.type !== "RSA PRIVATE KEY") {
            var Q = new Error('Could not convert private key from PEM; PEM header type is not "PRIVATE KEY" or "RSA PRIVATE KEY".');
            throw Q.headerType = B.type, Q
        }
        if (B.procType && B.procType.type === "ENCRYPTED") throw new Error("Could not convert private key from PEM; PEM is encrypted.");
        var Z = nR0.fromDer(B.body);
        return r01.privateKeyFromAsn1(Z)
    };
    r01.privateKeyToPem = function(A, B) {
        var Q = {
            type: "RSA PRIVATE KEY",
            body: nR0.toDer(r01.privateKeyToAsn1(A)).getBytes()
        };
        return Xb.pem.encode(Q, {
            maxline: B
        })
    };
    r01.privateKeyInfoToPem = function(A, B) {
        var Q = {
            type: "PRIVATE KEY",
            body: nR0.toDer(A).getBytes()
        };
        return Xb.pem.encode(Q, {
            maxline: B
        })
    }
});