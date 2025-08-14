var Uj2 = E((zj2) => {
    Object.defineProperty(zj2, "__esModule", {
        value: !0
    });
    zj2.W3CBaggagePropagator = void 0;
    var VY0 = JQ(),
        X06 = z31(),
        uu = JY0(),
        KY0 = XY0();
    class Hj2 {
        inject(A, B, Q) {
            let Z = VY0.propagation.getBaggage(A);
            if (!Z || X06.isTracingSuppressed(A)) return;
            let D = KY0.getKeyPairs(Z).filter((F) => {
                    return F.length <= uu.BAGGAGE_MAX_PER_NAME_VALUE_PAIRS
                }).slice(0, uu.BAGGAGE_MAX_NAME_VALUE_PAIRS),
                G = KY0.serializeKeyPairs(D);
            if (G.length > 0) Q.set(B, uu.BAGGAGE_HEADER, G)
        }
        extract(A, B, Q) {
            let Z = Q.get(B, uu.BAGGAGE_HEADER),
                D = Array.isArray(Z) ? Z.join(uu.BAGGAGE_ITEMS_SEPARATOR) : Z;
            if (!D) return A;
            let G = {};
            if (D.length === 0) return A;
            if (D.split(uu.BAGGAGE_ITEMS_SEPARATOR).forEach((I) => {
                    let Y = KY0.parsePairKeyValue(I);
                    if (Y) {
                        let W = {
                            value: Y.value
                        };
                        if (Y.metadata) W.metadata = Y.metadata;
                        G[Y.key] = W
                    }
                }), Object.entries(G).length === 0) return A;
            return VY0.propagation.setBaggage(A, VY0.propagation.createBaggage(G))
        }
        fields() {
            return [uu.BAGGAGE_HEADER]
        }
    }
    zj2.W3CBaggagePropagator = Hj2
});