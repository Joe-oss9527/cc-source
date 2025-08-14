var kT1 = E((Ld2) => {
    Object.defineProperty(Ld2, "__esModule", {
        value: !0
    });
    Ld2.isObservableInstrument = Ld2.ObservableUpDownCounterInstrument = Ld2.ObservableGaugeInstrument = Ld2.ObservableCounterInstrument = Ld2.ObservableInstrument = Ld2.HistogramInstrument = Ld2.GaugeInstrument = Ld2.CounterInstrument = Ld2.UpDownCounterInstrument = Ld2.SyncInstrument = void 0;
    var Wt = JQ(),
        TG6 = b3();
    class Jt {
        _writableMetricStorage;
        _descriptor;
        constructor(A, B) {
            this._writableMetricStorage = A, this._descriptor = B
        }
        _record(A, B = {}, Q = Wt.context.active()) {
            if (typeof A !== "number") {
                Wt.diag.warn(`non-number value provided to metric ${this._descriptor.name}: ${A}`);
                return
            }
            if (this._descriptor.valueType === Wt.ValueType.INT && !Number.isInteger(A)) {
                if (Wt.diag.warn(`INT value type cannot accept a floating-point value for ${this._descriptor.name}, ignoring the fractional digits.`), A = Math.trunc(A), !Number.isInteger(A)) return
            }
            this._writableMetricStorage.record(A, B, Q, TG6.millisToHrTime(Date.now()))
        }
    }
    Ld2.SyncInstrument = Jt;
    class zd2 extends Jt {
        add(A, B, Q) {
            this._record(A, B, Q)
        }
    }
    Ld2.UpDownCounterInstrument = zd2;
    class Ed2 extends Jt {
        add(A, B, Q) {
            if (A < 0) {
                Wt.diag.warn(`negative value provided to counter ${this._descriptor.name}: ${A}`);
                return
            }
            this._record(A, B, Q)
        }
    }
    Ld2.CounterInstrument = Ed2;
    class Ud2 extends Jt {
        record(A, B, Q) {
            this._record(A, B, Q)
        }
    }
    Ld2.GaugeInstrument = Ud2;
    class wd2 extends Jt {
        record(A, B, Q) {
            if (A < 0) {
                Wt.diag.warn(`negative value provided to histogram ${this._descriptor.name}: ${A}`);
                return
            }
            this._record(A, B, Q)
        }
    }
    Ld2.HistogramInstrument = wd2;
    class Xt {
        _observableRegistry;
        _metricStorages;
        _descriptor;
        constructor(A, B, Q) {
            this._observableRegistry = Q, this._descriptor = A, this._metricStorages = B
        }
        addCallback(A) {
            this._observableRegistry.addCallback(A, this)
        }
        removeCallback(A) {
            this._observableRegistry.removeCallback(A, this)
        }
    }
    Ld2.ObservableInstrument = Xt;
    class $d2 extends Xt {}
    Ld2.ObservableCounterInstrument = $d2;
    class qd2 extends Xt {}
    Ld2.ObservableGaugeInstrument = qd2;
    class Nd2 extends Xt {}
    Ld2.ObservableUpDownCounterInstrument = Nd2;

    function PG6(A) {
        return A instanceof Xt
    }
    Ld2.isObservableInstrument = PG6
});