var yf0 = E((jf0) => {
    Object.defineProperty(jf0, "__esModule", {
        value: !0
    });
    var Pf0 = EA(),
        a21 = n21(),
        SF9 = lc1(),
        jF9 = c21(),
        iJ1 = i21();
    class Sf0 {
        constructor(A) {
            if (this._client = A, this._buckets = new Map, this._bucketsTotalWeight = 0, this._interval = setInterval(() => this._flush(), a21.DEFAULT_FLUSH_INTERVAL), this._interval.unref) this._interval.unref();
            this._flushShift = Math.floor(Math.random() * a21.DEFAULT_FLUSH_INTERVAL / 1000), this._forceFlush = !1
        }
        add(A, B, Q, Z = "none", D = {}, G = Pf0.timestampInSeconds()) {
            let F = Math.floor(G),
                I = iJ1.sanitizeMetricKey(B),
                Y = iJ1.sanitizeTags(D),
                W = iJ1.sanitizeUnit(Z),
                J = iJ1.getBucketKey(A, I, W, Y),
                X = this._buckets.get(J),
                V = X && A === a21.SET_METRIC_TYPE ? X.metric.weight : 0;
            if (X) {
                if (X.metric.add(Q), X.timestamp < F) X.timestamp = F
            } else X = {
                metric: new SF9.METRIC_MAP[A](Q),
                timestamp: F,
                metricType: A,
                name: I,
                unit: W,
                tags: Y
            }, this._buckets.set(J, X);
            let K = typeof Q === "string" ? X.metric.weight - V : Q;
            if (jF9.updateMetricSummaryOnActiveSpan(A, I, K, W, D, J), this._bucketsTotalWeight += X.metric.weight, this._bucketsTotalWeight >= a21.MAX_WEIGHT) this.flush()
        }
        flush() {
            this._forceFlush = !0, this._flush()
        }
        close() {
            this._forceFlush = !0, clearInterval(this._interval), this._flush()
        }
        _flush() {
            if (this._forceFlush) {
                this._forceFlush = !1, this._bucketsTotalWeight = 0, this._captureMetrics(this._buckets), this._buckets.clear();
                return
            }
            let A = Math.floor(Pf0.timestampInSeconds()) - a21.DEFAULT_FLUSH_INTERVAL / 1000 - this._flushShift,
                B = new Map;
            for (let [Q, Z] of this._buckets)
                if (Z.timestamp <= A) B.set(Q, Z), this._bucketsTotalWeight -= Z.metric.weight;
            for (let [Q] of B) this._buckets.delete(Q);
            this._captureMetrics(B)
        }
        _captureMetrics(A) {
            if (A.size > 0 && this._client.captureAggregateMetrics) {
                let B = Array.from(A).map(([, Q]) => Q);
                this._client.captureAggregateMetrics(B)
            }
        }
    }
    jf0.MetricsAggregator = Sf0
});