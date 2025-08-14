var GXB = E((U23, DXB) => {
    var {
        defineProperty: J_1,
        getOwnPropertyDescriptor: Wl6,
        getOwnPropertyNames: Jl6
    } = Object, Xl6 = Object.prototype.hasOwnProperty, ED1 = (A, B) => J_1(A, "name", {
        value: B,
        configurable: !0
    }), Vl6 = (A, B) => {
        for (var Q in B) J_1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Kl6 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Jl6(B))
                if (!Xl6.call(A, D) && D !== Q) J_1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Wl6(B, D)) || Z.enumerable
                })
        }
        return A
    }, Cl6 = (A) => Kl6(J_1({}, "__esModule", {
        value: !0
    }), A), oJB = {};
    Vl6(oJB, {
        eventStreamHandlingMiddleware: () => AXB,
        eventStreamHandlingMiddlewareOptions: () => BXB,
        eventStreamHeaderMiddleware: () => QXB,
        eventStreamHeaderMiddlewareOptions: () => ZXB,
        getEventStreamPlugin: () => Hl6,
        resolveEventStreamConfig: () => tJB
    });
    DXB.exports = Cl6(oJB);

    function tJB(A) {
        let {
            signer: B,
            signer: Q
        } = A, Z = Object.assign(A, {
            eventSigner: B,
            messageSigner: Q
        }), D = Z.eventStreamPayloadHandlerProvider(Z);
        return Object.assign(Z, {
            eventStreamPayloadHandler: D
        })
    }
    ED1(tJB, "resolveEventStreamConfig");
    var eJB = rJB(),
        AXB = ED1((A) => (B, Q) => async (Z) => {
            let {
                request: D
            } = Z;
            if (!eJB.HttpRequest.isInstance(D)) return B(Z);
            return A.eventStreamPayloadHandler.handle(B, Z, Q)
        }, "eventStreamHandlingMiddleware"),
        BXB = {
            tags: ["EVENT_STREAM", "SIGNATURE", "HANDLE"],
            name: "eventStreamHandlingMiddleware",
            relation: "after",
            toMiddleware: "awsAuthMiddleware",
            override: !0
        },
        QXB = ED1((A) => async (B) => {
            let {
                request: Q
            } = B;
            if (!eJB.HttpRequest.isInstance(Q)) return A(B);
            return Q.headers = {
                ...Q.headers,
                "content-type": "application/vnd.amazon.eventstream",
                "x-amz-content-sha256": "STREAMING-AWS4-HMAC-SHA256-EVENTS"
            }, A({
                ...B,
                request: Q
            })
        }, "eventStreamHeaderMiddleware"),
        ZXB = {
            step: "build",
            tags: ["EVENT_STREAM", "HEADER", "CONTENT_TYPE", "CONTENT_SHA256"],
            name: "eventStreamHeaderMiddleware",
            override: !0
        },
        Hl6 = ED1((A) => ({
            applyToStack: ED1((B) => {
                B.addRelativeTo(AXB(A), BXB), B.add(QXB, ZXB)
            }, "applyToStack")
        }), "getEventStreamPlugin")
});