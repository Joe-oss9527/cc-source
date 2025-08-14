var kc1 = E((If0) => {
    Object.defineProperty(If0, "__esModule", {
        value: !0
    });
    var fl = EA();

    function nD9(A, B) {
        if (!B) return A;
        return A.sdk = A.sdk || {}, A.sdk.name = A.sdk.name || B.name, A.sdk.version = A.sdk.version || B.version, A.sdk.integrations = [...A.sdk.integrations || [], ...B.integrations || []], A.sdk.packages = [...A.sdk.packages || [], ...B.packages || []], A
    }

    function aD9(A, B, Q, Z) {
        let D = fl.getSdkMetadataForEnvelopeHeader(Q),
            G = {
                sent_at: new Date().toISOString(),
                ...D && {
                    sdk: D
                },
                ...!!Z && B && {
                    dsn: fl.dsnToString(B)
                }
            },
            F = "aggregates" in A ? [{
                type: "sessions"
            }, A] : [{
                type: "session"
            }, A.toJSON()];
        return fl.createEnvelope(G, [F])
    }

    function sD9(A, B, Q, Z) {
        let D = fl.getSdkMetadataForEnvelopeHeader(Q),
            G = A.type && A.type !== "replay_event" ? A.type : "event";
        nD9(A, Q && Q.sdk);
        let F = fl.createEventEnvelopeHeaders(A, D, Z, B);
        delete A.sdkProcessingMetadata;
        let I = [{
            type: G
        }, A];
        return fl.createEnvelope(F, [I])
    }
    If0.createEventEnvelope = sD9;
    If0.createSessionEnvelope = aD9
});