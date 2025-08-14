var MO = E((as0) => {
    Object.defineProperty(as0, "__esModule", {
        value: !0
    });
    as0._setObjectInStorage = as0._getObjectFromStorage = as0.Storage = void 0;
    var ly9 = hW(),
        py9 = Ih(),
        pB1 = {},
        Si1 = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "InMemory",
            getItem: (A) => pB1[A] ? pB1[A] : null,
            setItem: (A, B) => {
                pB1[A] = B
            },
            removeItem: (A) => {
                delete pB1[A]
            },
            getAllKeys: () => Object.keys(pB1)
        },
        fV1 = null;
    try {
        let A = py9._getWindowSafe();
        if (A && A.localStorage && typeof A.localStorage.getItem === "function") fV1 = {
            isReady: () => !0,
            isReadyResolver: () => null,
            getProviderName: () => "LocalStorage",
            getItem: (B) => A.localStorage.getItem(B),
            setItem: (B, Q) => A.localStorage.setItem(B, Q),
            removeItem: (B) => A.localStorage.removeItem(B),
            getAllKeys: () => Object.keys(A.localStorage)
        }
    } catch (A) {
        ly9.Log.warn("Failed to setup localStorageProvider.")
    }
    var Pi1 = fV1 !== null && fV1 !== void 0 ? fV1 : Si1,
        KN = Pi1;

    function iy9(A) {
        try {
            return A()
        } catch (B) {
            if (B instanceof Error && B.name === "SecurityError") return as0.Storage._setProvider(Si1), null;
            throw B
        }
    }
    as0.Storage = {
        isReady: () => KN.isReady(),
        isReadyResolver: () => KN.isReadyResolver(),
        getProviderName: () => KN.getProviderName(),
        getItem: (A) => iy9(() => KN.getItem(A)),
        setItem: (A, B) => KN.setItem(A, B),
        removeItem: (A) => KN.removeItem(A),
        getAllKeys: () => KN.getAllKeys(),
        _setProvider: (A) => {
            Pi1 = A, KN = A
        },
        _setDisabled: (A) => {
            if (A) KN = Si1;
            else KN = Pi1
        }
    };

    function ny9(A) {
        let B = as0.Storage.getItem(A);
        return JSON.parse(B !== null && B !== void 0 ? B : "null")
    }
    as0._getObjectFromStorage = ny9;

    function ay9(A, B) {
        as0.Storage.setItem(A, JSON.stringify(B))
    }
    as0._setObjectInStorage = ay9
});