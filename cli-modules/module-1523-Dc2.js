var Dc2 = E((Qc2) => {
    Object.defineProperty(Qc2, "__esModule", {
        value: !0
    });
    Qc2.MultiMetricStorage = void 0;
    class Bc2 {
        _backingStorages;
        constructor(A) {
            this._backingStorages = A
        }
        record(A, B, Q, Z) {
            this._backingStorages.forEach((D) => {
                D.record(A, B, Q, Z)
            })
        }
    }
    Qc2.MultiMetricStorage = Bc2
});