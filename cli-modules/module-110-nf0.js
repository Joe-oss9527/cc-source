var nf0 = E((if0) => {
    Object.defineProperty(if0, "__esModule", {
        value: !0
    });
    var ic1 = EA(),
        oF9 = vG(),
        pf0 = 100,
        nc1 = 5000,
        tF9 = 3600000;

    function pc1(A, B) {
        oF9.DEBUG_BUILD && ic1.logger.info(`[Offline]: ${A}`, B)
    }

    function eF9(A) {
        return (B) => {
            let Q = A(B),
                Z = B.createStore ? B.createStore(B) : void 0,
                D = nc1,
                G;

            function F(J, X, V) {
                if (ic1.envelopeContainsItemType(J, ["replay_event", "replay_recording", "client_report"])) return !1;
                if (B.shouldStore) return B.shouldStore(J, X, V);
                return !0
            }

            function I(J) {
                if (!Z) return;
                if (G) clearTimeout(G);
                if (G = setTimeout(async () => {
                        G = void 0;
                        let X = await Z.pop();
                        if (X) pc1("Attempting to send previously queued event"), W(X).catch((V) => {
                            pc1("Failed to retry sending", V)
                        })
                    }, J), typeof G !== "number" && G.unref) G.unref()
            }

            function Y() {
                if (G) return;
                I(D), D = Math.min(D * 2, tF9)
            }
            async function W(J) {
                try {
                    let X = await Q.send(J),
                        V = pf0;
                    if (X) {
                        if (X.headers && X.headers["retry-after"]) V = ic1.parseRetryAfterHeader(X.headers["retry-after"]);
                        else if ((X.statusCode || 0) >= 400) return X
                    }
                    return I(V), D = nc1, X
                } catch (X) {
                    if (Z && await F(J, X, D)) return await Z.insert(J), Y(), pc1("Error sending. Event queued", X), {};
                    else throw X
                }
            }
            if (B.flushAtStartup) Y();
            return {
                send: W,
                flush: (J) => Q.flush(J)
            }
        }
    }
    if0.MIN_DELAY = pf0;
    if0.START_DELAY = nc1;
    if0.makeOfflineTransport = eF9
});