var gOA = E((Y45, hOA) => {
    var {
        kFree: gPQ,
        kConnected: uPQ,
        kPending: mPQ,
        kQueued: dPQ,
        kRunning: cPQ,
        kSize: lPQ
    } = XZ(), ih = Symbol("pool");
    class fOA {
        constructor(A) {
            this[ih] = A
        }
        get connected() {
            return this[ih][uPQ]
        }
        get free() {
            return this[ih][gPQ]
        }
        get pending() {
            return this[ih][mPQ]
        }
        get queued() {
            return this[ih][dPQ]
        }
        get running() {
            return this[ih][cPQ]
        }
        get size() {
            return this[ih][lPQ]
        }
    }
    hOA.exports = fOA
});