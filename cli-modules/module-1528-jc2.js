var jc2 = E((Pc2) => {
    Object.defineProperty(Pc2, "__esModule", {
        value: !0
    });
    Pc2.MeterSharedState = void 0;
    var EF6 = T31(),
        UF6 = Pd2(),
        wF6 = A$(),
        $F6 = cd2(),
        qF6 = Ac2(),
        NF6 = Dc2(),
        LF6 = zc2(),
        MF6 = $c2(),
        RF6 = xT1();
    class Tc2 {
        _meterProviderSharedState;
        _instrumentationScope;
        metricStorageRegistry = new qF6.MetricStorageRegistry;
        observableRegistry = new LF6.ObservableRegistry;
        meter;
        constructor(A, B) {
            this._meterProviderSharedState = A, this._instrumentationScope = B, this.meter = new UF6.Meter(this)
        }
        registerMetricStorage(A) {
            let B = this._registerMetricStorage(A, MF6.SyncMetricStorage);
            if (B.length === 1) return B[0];
            return new NF6.MultiMetricStorage(B)
        }
        registerAsyncMetricStorage(A) {
            return this._registerMetricStorage(A, $F6.AsyncMetricStorage)
        }
        async collect(A, B, Q) {
            let Z = await this.observableRegistry.observe(B, Q?.timeoutMillis),
                D = this.metricStorageRegistry.getStorages(A);
            if (D.length === 0) return null;
            let G = D.map((F) => {
                return F.collect(A, B)
            }).filter(wF6.isNotNullish);
            if (G.length === 0) return {
                errors: Z
            };
            return {
                scopeMetrics: {
                    scope: this._instrumentationScope,
                    metrics: G
                },
                errors: Z
            }
        }
        _registerMetricStorage(A, B) {
            let Z = this._meterProviderSharedState.viewRegistry.findViews(A, this._instrumentationScope).map((D) => {
                let G = EF6.createInstrumentDescriptorWithView(D, A),
                    F = this.metricStorageRegistry.findOrUpdateCompatibleStorage(G);
                if (F != null) return F;
                let I = D.aggregation.createAggregator(G),
                    Y = new B(G, I, D.attributesProcessor, this._meterProviderSharedState.metricCollectors, D.aggregationCardinalityLimit);
                return this.metricStorageRegistry.register(Y), Y
            });
            if (Z.length === 0) {
                let G = this._meterProviderSharedState.selectAggregations(A.type).map(([F, I]) => {
                    let Y = this.metricStorageRegistry.findOrUpdateCompatibleCollectorStorage(F, A);
                    if (Y != null) return Y;
                    let W = I.createAggregator(A),
                        J = F.selectCardinalityLimit(A.type),
                        X = new B(A, W, RF6.createNoopAttributesProcessor(), [F], J);
                    return this.metricStorageRegistry.registerForCollector(F, X), X
                });
                Z = Z.concat(G)
            }
            return Z
        }
    }
    Pc2.MeterSharedState = Tc2
});