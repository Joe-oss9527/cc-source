var Ef0 = E((zf0) => {
    Object.defineProperty(zf0, "__esModule", {
        value: !0
    });
    var Hf0 = EA(),
        lG9 = i21();

    function pG9(A, B, Q, Z) {
        let D = {
            sent_at: new Date().toISOString()
        };
        if (Q && Q.sdk) D.sdk = {
            name: Q.sdk.name,
            version: Q.sdk.version
        };
        if (!!Z && B) D.dsn = Hf0.dsnToString(B);
        let G = iG9(A);
        return Hf0.createEnvelope(D, [G])
    }

    function iG9(A) {
        let B = lG9.serializeMetricBuckets(A);
        return [{
            type: "statsd",
            length: B.length
        }, B]
    }
    zf0.createMetricEnvelope = pG9
});