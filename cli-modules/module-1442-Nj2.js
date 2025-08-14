var Nj2 = E(($j2) => {
    Object.defineProperty($j2, "__esModule", {
        value: !0
    });
    $j2.AnchoredClock = void 0;
    class wj2 {
        _monotonicClock;
        _epochMillis;
        _performanceMillis;
        constructor(A, B) {
            this._monotonicClock = B, this._epochMillis = A.now(), this._performanceMillis = B.now()
        }
        now() {
            let A = this._monotonicClock.now() - this._performanceMillis;
            return this._epochMillis + A
        }
    }
    $j2.AnchoredClock = wj2
});