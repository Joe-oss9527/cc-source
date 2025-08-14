var XY0 = E((Kj2) => {
    Object.defineProperty(Kj2, "__esModule", {
        value: !0
    });
    Kj2.parseKeyPairsIntoRecord = Kj2.parsePairKeyValue = Kj2.getKeyPairs = Kj2.serializeKeyPairs = void 0;
    var D06 = JQ(),
        gu = JY0();

    function G06(A) {
        return A.reduce((B, Q) => {
            let Z = `${B}${B!==""?gu.BAGGAGE_ITEMS_SEPARATOR:""}${Q}`;
            return Z.length > gu.BAGGAGE_MAX_TOTAL_LENGTH ? B : Z
        }, "")
    }
    Kj2.serializeKeyPairs = G06;

    function F06(A) {
        return A.getAllEntries().map(([B, Q]) => {
            let Z = `${encodeURIComponent(B)}=${encodeURIComponent(Q.value)}`;
            if (Q.metadata !== void 0) Z += gu.BAGGAGE_PROPERTIES_SEPARATOR + Q.metadata.toString();
            return Z
        })
    }
    Kj2.getKeyPairs = F06;

    function Vj2(A) {
        let B = A.split(gu.BAGGAGE_PROPERTIES_SEPARATOR);
        if (B.length <= 0) return;
        let Q = B.shift();
        if (!Q) return;
        let Z = Q.indexOf(gu.BAGGAGE_KEY_PAIR_SEPARATOR);
        if (Z <= 0) return;
        let D = decodeURIComponent(Q.substring(0, Z).trim()),
            G = decodeURIComponent(Q.substring(Z + 1).trim()),
            F;
        if (B.length > 0) F = D06.baggageEntryMetadataFromString(B.join(gu.BAGGAGE_PROPERTIES_SEPARATOR));
        return {
            key: D,
            value: G,
            metadata: F
        }
    }
    Kj2.parsePairKeyValue = Vj2;

    function I06(A) {
        if (typeof A !== "string" || A.length === 0) return {};
        return A.split(gu.BAGGAGE_ITEMS_SEPARATOR).map((B) => {
            return Vj2(B)
        }).filter((B) => B !== void 0 && B.value.length > 0).reduce((B, Q) => {
            return B[Q.key] = Q.value, B
        }, {})
    }
    Kj2.parseKeyPairsIntoRecord = I06
});