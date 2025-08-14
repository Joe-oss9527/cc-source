var Q00 = E((uQ5, MMA) => {
    var Hn = 0,
        s10 = 1000,
        r10 = (s10 >> 1) - 1,
        sO, o10 = Symbol("kFastTimer"),
        rO = [],
        t10 = -2,
        e10 = -1,
        NMA = 0,
        qMA = 1;

    function A00() {
        Hn += r10;
        let A = 0,
            B = rO.length;
        while (A < B) {
            let Q = rO[A];
            if (Q._state === NMA) Q._idleStart = Hn - r10, Q._state = qMA;
            else if (Q._state === qMA && Hn >= Q._idleStart + Q._idleTimeout) Q._state = e10, Q._idleStart = -1, Q._onTimeout(Q._timerArg);
            if (Q._state === e10) {
                if (Q._state = t10, --B !== 0) rO[A] = rO[B]
            } else ++A
        }
        if (rO.length = B, rO.length !== 0) LMA()
    }

    function LMA() {
        if (sO) sO.refresh();
        else if (clearTimeout(sO), sO = setTimeout(A00, r10), sO.unref) sO.unref()
    }
    class B00 {
        [o10] = !0;
        _state = t10;
        _idleTimeout = -1;
        _idleStart = -1;
        _onTimeout;
        _timerArg;
        constructor(A, B, Q) {
            this._onTimeout = A, this._idleTimeout = B, this._timerArg = Q, this.refresh()
        }
        refresh() {
            if (this._state === t10) rO.push(this);
            if (!sO || rO.length === 1) LMA();
            this._state = NMA
        }
        clear() {
            this._state = e10, this._idleStart = -1
        }
    }
    MMA.exports = {
        setTimeout(A, B, Q) {
            return B <= s10 ? setTimeout(A, B, Q) : new B00(A, B, Q)
        },
        clearTimeout(A) {
            if (A[o10]) A.clear();
            else clearTimeout(A)
        },
        setFastTimeout(A, B, Q) {
            return new B00(A, B, Q)
        },
        clearFastTimeout(A) {
            A.clear()
        },
        now() {
            return Hn
        },
        tick(A = 0) {
            Hn += A - s10 + 1, A00(), A00()
        },
        reset() {
            Hn = 0, rO.length = 0, clearTimeout(sO), sO = null
        },
        kFastTimer: o10
    }
});