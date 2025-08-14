var mi1 = E((ur0) => {
    Object.defineProperty(ur0, "__esModule", {
        value: !0
    });
    ur0.createMemoKey = ur0.MemoPrefix = void 0;
    ur0.MemoPrefix = {
        _gate: "g",
        _dynamicConfig: "c",
        _experiment: "e",
        _layer: "l",
        _paramStore: "p"
    };
    var kk9 = new Set([]),
        _k9 = new Set(["userPersistedValues"]);

    function xk9(A, B, Q) {
        let Z = `${A}|${B}`;
        if (!Q) return Z;
        for (let D of Object.keys(Q)) {
            if (_k9.has(D)) return;
            if (kk9.has(D)) Z += `|${D}=true`;
            else Z += `|${D}=${Q[D]}`
        }
        return Z
    }
    ur0.createMemoKey = xk9
});