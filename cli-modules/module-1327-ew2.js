var ew2 = E((ow2) => {
    Object.defineProperty(ow2, "__esModule", {
        value: !0
    });
    ow2.fromInstanceMetadata = void 0;
    var _l4 = ZE(),
        xl4 = TF(),
        vl4 = (A) => {
            return A?.logger?.debug("@smithy/credential-provider-imds", "fromInstanceMetadata"), async () => xl4.fromInstanceMetadata(A)().then((B) => _l4.setCredentialFeature(B, "CREDENTIALS_IMDS", "0"))
        };
    ow2.fromInstanceMetadata = vl4
});