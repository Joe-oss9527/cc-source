var PU1 = E((_45, ESA) => {
    var CSA = Symbol.for("undici.globalDispatcher.1"),
        {
            InvalidArgumentError: fyQ
        } = E5(),
        hyQ = yn();
    if (zSA() === void 0) HSA(new hyQ);

    function HSA(A) {
        if (!A || typeof A.dispatch !== "function") throw new fyQ("Argument agent must implement Agent");
        Object.defineProperty(globalThis, CSA, {
            value: A,
            writable: !0,
            enumerable: !1,
            configurable: !1
        })
    }

    function zSA() {
        return globalThis[CSA]
    }
    ESA.exports = {
        setGlobalDispatcher: HSA,
        getGlobalDispatcher: zSA
    }
});