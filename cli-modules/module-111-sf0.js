var sf0 = E((af0) => {
    Object.defineProperty(af0, "__esModule", {
        value: !0
    });
    var ac1 = EA(),
        ZI9 = dJ1();

    function sc1(A, B) {
        let Q;
        return ac1.forEachEnvelopeItem(A, (Z, D) => {
            if (B.includes(D)) Q = Array.isArray(Z) ? Z[1] : void 0;
            return !!Q
        }), Q
    }

    function DI9(A, B) {
        return (Q) => {
            let Z = A(Q);
            return {
                ...Z,
                send: async (D) => {
                    let G = sc1(D, ["event", "transaction", "profile", "replay_event"]);
                    if (G) G.release = B;
                    return Z.send(D)
                }
            }
        }
    }

    function GI9(A, B) {
        return ac1.createEnvelope(B ? {
            ...A[0],
            dsn: B
        } : A[0], A[1])
    }

    function FI9(A, B) {
        return (Q) => {
            let Z = A(Q),
                D = new Map;

            function G(Y, W) {
                let J = W ? `${Y}:${W}` : Y,
                    X = D.get(J);
                if (!X) {
                    let V = ac1.dsnFromString(Y);
                    if (!V) return;
                    let K = ZI9.getEnvelopeEndpointWithUrlEncodedAuth(V, Q.tunnel);
                    X = W ? DI9(A, W)({
                        ...Q,
                        url: K
                    }) : A({
                        ...Q,
                        url: K
                    }), D.set(J, X)
                }
                return [Y, X]
            }
            async function F(Y) {
                function W(V) {
                    let K = V && V.length ? V : ["event"];
                    return sc1(Y, K)
                }
                let J = B({
                    envelope: Y,
                    getEvent: W
                }).map((V) => {
                    if (typeof V === "string") return G(V, void 0);
                    else return G(V.dsn, V.release)
                }).filter((V) => !!V);
                if (J.length === 0) J.push(["", Z]);
                return (await Promise.all(J.map(([V, K]) => K.send(GI9(Y, V)))))[0]
            }
            async function I(Y) {
                let W = [await Z.flush(Y)];
                for (let [, J] of D) W.push(await J.flush(Y));
                return W.every((J) => J)
            }
            return {
                send: F,
                flush: I
            }
        }
    }
    af0.eventFromEnvelope = sc1;
    af0.makeMultiplexedTransport = FI9
});