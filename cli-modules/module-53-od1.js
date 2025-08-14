var od1 = E((Kv0) => {
    Object.defineProperty(Kv0, "__esModule", {
        value: !0
    });
    var l99 = Jd1(),
        p99 = P21(),
        Xv0 = pH();

    function i99(A, B = []) {
        return [A, B]
    }

    function n99(A, B) {
        let [Q, Z] = A;
        return [Q, [...Z, B]]
    }

    function Vv0(A, B) {
        let Q = A[1];
        for (let Z of Q) {
            let D = Z[0].type;
            if (B(Z, D)) return !0
        }
        return !1
    }

    function a99(A, B) {
        return Vv0(A, (Q, Z) => B.includes(Z))
    }

    function rd1(A, B) {
        return (B || new TextEncoder).encode(A)
    }

    function s99(A, B) {
        let [Q, Z] = A, D = JSON.stringify(Q);

        function G(F) {
            if (typeof D === "string") D = typeof F === "string" ? D + F : [rd1(D, B), F];
            else D.push(typeof F === "string" ? rd1(F, B) : F)
        }
        for (let F of Z) {
            let [I, Y] = F;
            if (G(`
${JSON.stringify(I)}
`), typeof Y === "string" || Y instanceof Uint8Array) G(Y);
            else {
                let W;
                try {
                    W = JSON.stringify(Y)
                } catch (J) {
                    W = JSON.stringify(p99.normalize(Y))
                }
                G(W)
            }
        }
        return typeof D === "string" ? D : r99(D)
    }

    function r99(A) {
        let B = A.reduce((D, G) => D + G.length, 0),
            Q = new Uint8Array(B),
            Z = 0;
        for (let D of A) Q.set(D, Z), Z += D.length;
        return Q
    }

    function o99(A, B, Q) {
        let Z = typeof A === "string" ? B.encode(A) : A;

        function D(Y) {
            let W = Z.subarray(0, Y);
            return Z = Z.subarray(Y + 1), W
        }

        function G() {
            let Y = Z.indexOf(10);
            if (Y < 0) Y = Z.length;
            return JSON.parse(Q.decode(D(Y)))
        }
        let F = G(),
            I = [];
        while (Z.length) {
            let Y = G(),
                W = typeof Y.length === "number" ? Y.length : void 0;
            I.push([Y, W ? D(W) : G()])
        }
        return [F, I]
    }

    function t99(A, B) {
        let Q = typeof A.data === "string" ? rd1(A.data, B) : A.data;
        return [Xv0.dropUndefinedKeys({
            type: "attachment",
            length: Q.length,
            filename: A.filename,
            content_type: A.contentType,
            attachment_type: A.attachmentType
        }), Q]
    }
    var e99 = {
        session: "session",
        sessions: "session",
        attachment: "attachment",
        transaction: "transaction",
        event: "error",
        client_report: "internal",
        user_report: "default",
        profile: "profile",
        replay_event: "replay",
        replay_recording: "replay",
        check_in: "monitor",
        feedback: "feedback",
        span: "span",
        statsd: "metric_bucket"
    };

    function AQ9(A) {
        return e99[A]
    }

    function BQ9(A) {
        if (!A || !A.sdk) return;
        let {
            name: B,
            version: Q
        } = A.sdk;
        return {
            name: B,
            version: Q
        }
    }

    function QQ9(A, B, Q, Z) {
        let D = A.sdkProcessingMetadata && A.sdkProcessingMetadata.dynamicSamplingContext;
        return {
            event_id: A.event_id,
            sent_at: new Date().toISOString(),
            ...B && {
                sdk: B
            },
            ...!!Q && Z && {
                dsn: l99.dsnToString(Z)
            },
            ...D && {
                trace: Xv0.dropUndefinedKeys({
                    ...D
                })
            }
        }
    }
    Kv0.addItemToEnvelope = n99;
    Kv0.createAttachmentEnvelopeItem = t99;
    Kv0.createEnvelope = i99;
    Kv0.createEventEnvelopeHeaders = QQ9;
    Kv0.envelopeContainsItemType = a99;
    Kv0.envelopeItemTypeToDataCategory = AQ9;
    Kv0.forEachEnvelopeItem = Vv0;
    Kv0.getSdkMetadataForEnvelopeHeader = BQ9;
    Kv0.parseEnvelope = o99;
    Kv0.serializeEnvelope = s99
});