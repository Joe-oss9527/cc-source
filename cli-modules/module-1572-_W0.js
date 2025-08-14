var _W0 = E((Gi2) => {
    Object.defineProperty(Gi2, "__esModule", {
        value: !0
    });
    Gi2.createExportMetricsServiceRequest = Gi2.toMetric = Gi2.toScopeMetrics = Gi2.toResourceMetrics = void 0;
    var Ai2 = JQ(),
        Ct = Ax(),
        KY6 = iT1(),
        v31 = nT1();

    function Qi2(A, B) {
        let Q = KY6.getOtlpEncoder(B);
        return {
            resource: v31.createResource(A.resource),
            schemaUrl: void 0,
            scopeMetrics: Zi2(A.scopeMetrics, Q)
        }
    }
    Gi2.toResourceMetrics = Qi2;

    function Zi2(A, B) {
        return Array.from(A.map((Q) => ({
            scope: v31.createInstrumentationScope(Q.scope),
            metrics: Q.metrics.map((Z) => Di2(Z, B)),
            schemaUrl: Q.scope.schemaUrl
        })))
    }
    Gi2.toScopeMetrics = Zi2;

    function Di2(A, B) {
        let Q = {
                name: A.descriptor.name,
                description: A.descriptor.description,
                unit: A.descriptor.unit
            },
            Z = EY6(A.aggregationTemporality);
        switch (A.dataPointType) {
            case Ct.DataPointType.SUM:
                Q.sum = {
                    aggregationTemporality: Z,
                    isMonotonic: A.isMonotonic,
                    dataPoints: Bi2(A, B)
                };
                break;
            case Ct.DataPointType.GAUGE:
                Q.gauge = {
                    dataPoints: Bi2(A, B)
                };
                break;
            case Ct.DataPointType.HISTOGRAM:
                Q.histogram = {
                    aggregationTemporality: Z,
                    dataPoints: HY6(A, B)
                };
                break;
            case Ct.DataPointType.EXPONENTIAL_HISTOGRAM:
                Q.exponentialHistogram = {
                    aggregationTemporality: Z,
                    dataPoints: zY6(A, B)
                };
                break
        }
        return Q
    }
    Gi2.toMetric = Di2;

    function CY6(A, B, Q) {
        let Z = {
            attributes: v31.toAttributes(A.attributes),
            startTimeUnixNano: Q.encodeHrTime(A.startTime),
            timeUnixNano: Q.encodeHrTime(A.endTime)
        };
        switch (B) {
            case Ai2.ValueType.INT:
                Z.asInt = A.value;
                break;
            case Ai2.ValueType.DOUBLE:
                Z.asDouble = A.value;
                break
        }
        return Z
    }

    function Bi2(A, B) {
        return A.dataPoints.map((Q) => {
            return CY6(Q, A.descriptor.valueType, B)
        })
    }

    function HY6(A, B) {
        return A.dataPoints.map((Q) => {
            let Z = Q.value;
            return {
                attributes: v31.toAttributes(Q.attributes),
                bucketCounts: Z.buckets.counts,
                explicitBounds: Z.buckets.boundaries,
                count: Z.count,
                sum: Z.sum,
                min: Z.min,
                max: Z.max,
                startTimeUnixNano: B.encodeHrTime(Q.startTime),
                timeUnixNano: B.encodeHrTime(Q.endTime)
            }
        })
    }

    function zY6(A, B) {
        return A.dataPoints.map((Q) => {
            let Z = Q.value;
            return {
                attributes: v31.toAttributes(Q.attributes),
                count: Z.count,
                min: Z.min,
                max: Z.max,
                sum: Z.sum,
                positive: {
                    offset: Z.positive.offset,
                    bucketCounts: Z.positive.bucketCounts
                },
                negative: {
                    offset: Z.negative.offset,
                    bucketCounts: Z.negative.bucketCounts
                },
                scale: Z.scale,
                zeroCount: Z.zeroCount,
                startTimeUnixNano: B.encodeHrTime(Q.startTime),
                timeUnixNano: B.encodeHrTime(Q.endTime)
            }
        })
    }

    function EY6(A) {
        switch (A) {
            case Ct.AggregationTemporality.DELTA:
                return 1;
            case Ct.AggregationTemporality.CUMULATIVE:
                return 2
        }
    }

    function UY6(A, B) {
        return {
            resourceMetrics: A.map((Q) => Qi2(Q, B))
        }
    }
    Gi2.createExportMetricsServiceRequest = UY6
});