var lh0 = E((ch0) => {
    Object.defineProperty(ch0, "__esModule", {
        value: !0
    });
    var UY9 = EA(),
        mh0 = n21(),
        wY9 = lc1(),
        $Y9 = c21(),
        sJ1 = i21();
    class dh0 {
        constructor(A) {
            this._client = A, this._buckets = new Map, this._interval = setInterval(() => this.flush(), mh0.DEFAULT_BROWSER_FLUSH_INTERVAL)
        }
        add(A, B, Q, Z = "none", D = {}, G = UY9.timestampInSeconds()) {
            let F = Math.floor(G),
                I = sJ1.sanitizeMetricKey(B),
                Y = sJ1.sanitizeTags(D),
                W = sJ1.sanitizeUnit(Z),
                J = sJ1.getBucketKey(A, I, W, Y),
                X = this._buckets.get(J),
                V = X && A === mh0.SET_METRIC_TYPE ? X.metric.weight : 0;
            if (X) {
                if (X.metric.add(Q), X.timestamp < F) X.timestamp = F
            } else X = {
                metric: new wY9.METRIC_MAP[A](Q),
                timestamp: F,
                metricType: A,
                name: I,
                unit: W,
                tags: Y
            }, this._buckets.set(J, X);
            let K = typeof Q === "string" ? X.metric.weight - V : Q;
            $Y9.updateMetricSummaryOnActiveSpan(A, I, K, W, D, J)
        }
        flush() {
            if (this._buckets.size === 0) return;
            if (this._client.captureAggregateMetrics) {
                let A = Array.from(this._buckets).map(([, B]) => B);
                this._client.captureAggregateMetrics(A)
            }
            this._buckets.clear()
        }
        close() {
            clearInterval(this._interval), this.flush()
        }
    }
    ch0.BrowserMetricsAggregator = dh0
});