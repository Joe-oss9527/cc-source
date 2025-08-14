var lc1 = E((Tf0) => {
    Object.defineProperty(Tf0, "__esModule", {
        value: !0
    });
    var pJ1 = n21(),
        NF9 = i21();
    class uc1 {
        constructor(A) {
            this._value = A
        }
        get weight() {
            return 1
        }
        add(A) {
            this._value += A
        }
        toString() {
            return `${this._value}`
        }
    }
    class mc1 {
        constructor(A) {
            this._last = A, this._min = A, this._max = A, this._sum = A, this._count = 1
        }
        get weight() {
            return 5
        }
        add(A) {
            if (this._last = A, A < this._min) this._min = A;
            if (A > this._max) this._max = A;
            this._sum += A, this._count++
        }
        toString() {
            return `${this._last}:${this._min}:${this._max}:${this._sum}:${this._count}`
        }
    }
    class dc1 {
        constructor(A) {
            this._value = [A]
        }
        get weight() {
            return this._value.length
        }
        add(A) {
            this._value.push(A)
        }
        toString() {
            return this._value.join(":")
        }
    }
    class cc1 {
        constructor(A) {
            this.first = A, this._value = new Set([A])
        }
        get weight() {
            return this._value.size
        }
        add(A) {
            this._value.add(A)
        }
        toString() {
            return Array.from(this._value).map((A) => typeof A === "string" ? NF9.simpleHash(A) : A).join(":")
        }
    }
    var LF9 = {
        [pJ1.COUNTER_METRIC_TYPE]: uc1,
        [pJ1.GAUGE_METRIC_TYPE]: mc1,
        [pJ1.DISTRIBUTION_METRIC_TYPE]: dc1,
        [pJ1.SET_METRIC_TYPE]: cc1
    };
    Tf0.CounterMetric = uc1;
    Tf0.DistributionMetric = dc1;
    Tf0.GaugeMetric = mc1;
    Tf0.METRIC_MAP = LF9;
    Tf0.SetMetric = cc1
});