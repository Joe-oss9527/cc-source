var gc1 = E((Rf0) => {
    Object.defineProperty(Rf0, "__esModule", {
        value: !0
    });
    var hc1 = EA();

    function GF9(A, B, Q, Z, D) {
        let G = {
            sent_at: new Date().toISOString()
        };
        if (Q && Q.sdk) G.sdk = {
            name: Q.sdk.name,
            version: Q.sdk.version
        };
        if (!!Z && !!D) G.dsn = hc1.dsnToString(D);
        if (B) G.trace = hc1.dropUndefinedKeys(B);
        let F = FF9(A);
        return hc1.createEnvelope(G, [F])
    }

    function FF9(A) {
        return [{
            type: "check_in"
        }, A]
    }
    Rf0.createCheckInEnvelope = GF9
});