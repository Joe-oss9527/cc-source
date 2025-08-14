var J00 = E((nQ5, IRA) => {
    var W00 = Symbol.for("undici.globalOrigin.1");

    function DRQ() {
        return globalThis[W00]
    }

    function GRQ(A) {
        if (A === void 0) {
            Object.defineProperty(globalThis, W00, {
                value: void 0,
                writable: !0,
                enumerable: !1,
                configurable: !1
            });
            return
        }
        let B = new URL(A);
        if (B.protocol !== "http:" && B.protocol !== "https:") throw new TypeError(`Only http & https urls are allowed, received ${B.protocol}`);
        Object.defineProperty(globalThis, W00, {
            value: B,
            writable: !0,
            enumerable: !1,
            configurable: !1
        })
    }
    IRA.exports = {
        getGlobalOrigin: DRQ,
        setGlobalOrigin: GRQ
    }
});