var qu0 = E(($u0) => {
    Object.defineProperty($u0, "__esModule", {
        value: !0
    });
    var dV9 = ml(),
        cV9 = dl(),
        lV9 = vf(),
        pV9 = cl(),
        Uu0 = Hu0(),
        wu0 = () => {
            return Uu0.getInteractionCount()
        },
        zu0 = 10,
        HO = [],
        Kl1 = {},
        Eu0 = (A) => {
            let B = HO[HO.length - 1],
                Q = Kl1[A.interactionId];
            if (Q || HO.length < zu0 || A.duration > B.latency) {
                if (Q) Q.entries.push(A), Q.latency = Math.max(Q.latency, A.duration);
                else {
                    let Z = {
                        id: A.interactionId,
                        latency: A.duration,
                        entries: [A]
                    };
                    Kl1[Z.id] = Z, HO.push(Z)
                }
                HO.sort((Z, D) => D.latency - Z.latency), HO.splice(zu0).forEach((Z) => {
                    delete Kl1[Z.id]
                })
            }
        },
        iV9 = () => {
            let A = Math.min(HO.length - 1, Math.floor(wu0() / 50));
            return HO[A]
        },
        nV9 = (A, B) => {
            B = B || {}, Uu0.initInteractionCountPolyfill();
            let Q = cV9.initMetric("INP"),
                Z, D = (F) => {
                    F.forEach((Y) => {
                        if (Y.interactionId) Eu0(Y);
                        if (Y.entryType === "first-input") {
                            if (!HO.some((J) => {
                                    return J.entries.some((X) => {
                                        return Y.duration === X.duration && Y.startTime === X.startTime
                                    })
                                })) Eu0(Y)
                        }
                    });
                    let I = iV9();
                    if (I && I.latency !== Q.value) Q.value = I.latency, Q.entries = I.entries, Z()
                },
                G = lV9.observe("event", D, {
                    durationThreshold: B.durationThreshold || 40
                });
            if (Z = dV9.bindReporter(A, Q, B.reportAllChanges), G) G.observe({
                type: "first-input",
                buffered: !0
            }), pV9.onHidden(() => {
                if (D(G.takeRecords()), Q.value < 0 && wu0() > 0) Q.value = 0, Q.entries = [];
                Z(!0)
            })
        };
    $u0.onINP = nV9
});