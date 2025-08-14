var Ln2 = E((qn2) => {
    Object.defineProperty(qn2, "__esModule", {
        value: !0
    });
    qn2.convertLegacyHttpOptions = void 0;
    var $n2 = zn2(),
        cW6 = wn2(),
        lW6 = JQ(),
        pW6 = y31();

    function iW6(A) {
        if (A?.keepAlive != null)
            if (A.httpAgentOptions != null) {
                if (A.httpAgentOptions.keepAlive == null) A.httpAgentOptions.keepAlive = A.keepAlive
            } else A.httpAgentOptions = {
                keepAlive: A.keepAlive
            };
        return A.httpAgentOptions
    }

    function nW6(A, B, Q, Z) {
        if (A.metadata) lW6.diag.warn("Metadata cannot be set when using http");
        return $n2.mergeOtlpHttpConfigurationWithDefaults({
            url: A.url,
            headers: pW6.wrapStaticHeadersInFunction(A.headers),
            concurrencyLimit: A.concurrencyLimit,
            timeoutMillis: A.timeoutMillis,
            compression: A.compression,
            agentOptions: iW6(A)
        }, cW6.getHttpConfigurationFromEnvironment(B, Q), $n2.getHttpConfigurationDefaults(Z, Q))
    }
    qn2.convertLegacyHttpOptions = nW6
});