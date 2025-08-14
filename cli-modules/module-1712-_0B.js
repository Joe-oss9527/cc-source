var _0B = E((y0B) => {
    Object.defineProperty(y0B, "__esModule", {
        value: !0
    });
    y0B.PrometheusExporter = void 0;
    var M71 = JQ(),
        aq6 = b3(),
        TV0 = Ax(),
        sq6 = W1("http"),
        rq6 = OV0(),
        oq6 = W1("url");
    class $x extends TV0.MetricReader {
        static DEFAULT_OPTIONS = {
            host: void 0,
            port: 9464,
            endpoint: "/metrics",
            prefix: "",
            appendTimestamp: !1,
            withResourceConstantLabels: void 0
        };
        _host;
        _port;
        _baseUrl;
        _endpoint;
        _server;
        _prefix;
        _appendTimestamp;
        _serializer;
        _startServerPromise;
        constructor(A = {}, B = () => {}) {
            super({
                aggregationSelector: (Z) => {
                    return {
                        type: TV0.AggregationType.DEFAULT
                    }
                },
                aggregationTemporalitySelector: (Z) => TV0.AggregationTemporality.CUMULATIVE,
                metricProducers: A.metricProducers
            });
            this._host = A.host || process.env.OTEL_EXPORTER_PROMETHEUS_HOST || $x.DEFAULT_OPTIONS.host, this._port = A.port || Number(process.env.OTEL_EXPORTER_PROMETHEUS_PORT) || $x.DEFAULT_OPTIONS.port, this._prefix = A.prefix || $x.DEFAULT_OPTIONS.prefix, this._appendTimestamp = typeof A.appendTimestamp === "boolean" ? A.appendTimestamp : $x.DEFAULT_OPTIONS.appendTimestamp;
            let Q = A.withResourceConstantLabels || $x.DEFAULT_OPTIONS.withResourceConstantLabels;
            if (this._server = sq6.createServer(this._requestHandler).unref(), this._serializer = new rq6.PrometheusSerializer(this._prefix, this._appendTimestamp, Q), this._baseUrl = `http://${this._host}:${this._port}/`, this._endpoint = (A.endpoint || $x.DEFAULT_OPTIONS.endpoint).replace(/^([^/])/, "/$1"), A.preventServerStart !== !0) this.startServer().then(B, (Z) => {
                M71.diag.error(Z), B(Z)
            });
            else if (B) queueMicrotask(B)
        }
        async onForceFlush() {}
        onShutdown() {
            return this.stopServer()
        }
        stopServer() {
            if (!this._server) return M71.diag.debug("Prometheus stopServer() was called but server was never started."), Promise.resolve();
            else return new Promise((A) => {
                this._server.close((B) => {
                    if (!B) M71.diag.debug("Prometheus exporter was stopped");
                    else if (B.code !== "ERR_SERVER_NOT_RUNNING") aq6.globalErrorHandler(B);
                    A()
                })
            })
        }
        startServer() {
            return this._startServerPromise ??= new Promise((A, B) => {
                this._server.once("error", B), this._server.listen({
                    port: this._port,
                    host: this._host
                }, () => {
                    M71.diag.debug(`Prometheus exporter server started: ${this._host}:${this._port}/${this._endpoint}`), A()
                })
            }), this._startServerPromise
        }
        getMetricsRequestHandler(A, B) {
            this._exportMetrics(B)
        }
        _requestHandler = (A, B) => {
            if (A.url != null && new oq6.URL(A.url, this._baseUrl).pathname === this._endpoint) this._exportMetrics(B);
            else this._notFound(B)
        };
        _exportMetrics = (A) => {
            A.statusCode = 200, A.setHeader("content-type", "text/plain"), this.collect().then((B) => {
                let {
                    resourceMetrics: Q,
                    errors: Z
                } = B;
                if (Z.length) M71.diag.error("PrometheusExporter: metrics collection errors", ...Z);
                A.end(this._serializer.serialize(Q))
            }, (B) => {
                A.end(`# failed to export metrics: ${B}`)
            })
        };
        _notFound = (A) => {
            A.statusCode = 404, A.end()
        }
    }
    y0B.PrometheusExporter = $x
});