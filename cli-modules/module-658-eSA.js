var eSA = E((m45, tSA) => {
    var {
        kConnected: aSA,
        kSize: sSA
    } = XZ();
    class rSA {
        constructor(A) {
            this.value = A
        }
        deref() {
            return this.value[aSA] === 0 && this.value[sSA] === 0 ? void 0 : this.value
        }
    }
    class oSA {
        constructor(A) {
            this.finalizer = A
        }
        register(A, B) {
            if (A.on) A.on("disconnect", () => {
                if (A[aSA] === 0 && A[sSA] === 0) this.finalizer(B)
            })
        }
        unregister(A) {}
    }
    tSA.exports = function() {
        if (process.env.NODE_V8_COVERAGE && process.version.startsWith("v18")) return process._rawDebug("Using compatibility WeakRef and FinalizationRegistry"), {
            WeakRef: rSA,
            FinalizationRegistry: oSA
        };
        return {
            WeakRef,
            FinalizationRegistry
        }
    }
});