var iV1 = E((Cr0) => {
    Object.defineProperty(Cr0, "__esModule", {
        value: !0
    });
    Cr0.StableID = void 0;
    var Ck9 = cB1(),
        Hk9 = hW(),
        Vr0 = MO(),
        zk9 = lV1(),
        pV1 = {};
    Cr0.StableID = {
        get: (A) => {
            if (pV1[A] == null) {
                let B = Ek9(A);
                if (B == null) B = zk9.getUUID(), Xr0(B, A);
                pV1[A] = B
            }
            return pV1[A]
        },
        setOverride: (A, B) => {
            pV1[B] = A, Xr0(A, B)
        }
    };

    function Kr0(A) {
        return `statsig.stable_id.${Ck9._getStorageKey(A)}`
    }

    function Xr0(A, B) {
        let Q = Kr0(B);
        try {
            Vr0._setObjectInStorage(Q, A)
        } catch (Z) {
            Hk9.Log.warn("Failed to save StableID")
        }
    }

    function Ek9(A) {
        let B = Kr0(A);
        return Vr0._getObjectFromStorage(B)
    }
});