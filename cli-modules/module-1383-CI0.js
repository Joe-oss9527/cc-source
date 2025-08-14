var CI0 = E((pO2) => {
    Object.defineProperty(pO2, "__esModule", {
        value: !0
    });
    pO2.defaultTextMapSetter = pO2.defaultTextMapGetter = void 0;
    pO2.defaultTextMapGetter = {
        get(A, B) {
            if (A == null) return;
            return A[B]
        },
        keys(A) {
            if (A == null) return [];
            return Object.keys(A)
        }
    };
    pO2.defaultTextMapSetter = {
        set(A, B, Q) {
            if (A == null) return;
            A[B] = Q
        }
    }
});