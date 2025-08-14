var OV0 = E((S0B) => {
    Object.defineProperty(S0B, "__esModule", {
        value: !0
    });
    S0B.PrometheusSerializer = void 0;
    var dq6 = JQ(),
        Um = Ax(),
        O0B = b3();

    function wS1(A) {
        return A.replace(/\\/g, "\\\\").replace(/\n/g, "\\n")
    }

    function T0B(A = "") {
        if (typeof A !== "string") A = JSON.stringify(A);
        return wS1(A).replace(/"/g, "\\\"")
    }
    var cq6 = /[^a-z0-9_]/gi,
        lq6 = /_{2,}/g;

    function RV0(A) {
        return A.replace(cq6, "_").replace(lq6, "_")
    }

    function MV0(A, B) {
        if (!A.endsWith("_total") && B.dataPointType === Um.DataPointType.SUM && B.isMonotonic) A = A + "_total";
        return A
    }

    function pq6(A) {
        if (A === 1 / 0) return "+Inf";
        else if (A === -1 / 0) return "-Inf";
        else return `${A}`
    }

    function iq6(A) {
        switch (A.dataPointType) {
            case Um.DataPointType.SUM:
                if (A.isMonotonic) return "counter";
                return "gauge";
            case Um.DataPointType.GAUGE:
                return "gauge";
            case Um.DataPointType.HISTOGRAM:
                return "histogram";
            default:
                return "untyped"
        }
    }

    function US1(A, B, Q, Z, D) {
        let G = !1,
            F = "";
        for (let [I, Y] of Object.entries(B)) {
            let W = RV0(I);
            G = !0, F += `${F.length>0?",":""}${W}="${T0B(Y)}"`
        }
        if (D)
            for (let [I, Y] of Object.entries(D)) {
                let W = RV0(I);
                G = !0, F += `${F.length>0?",":""}${W}="${T0B(Y)}"`
            }
        if (G) A += `{${F}}`;
        return `${A} ${pq6(Q)}${Z!==void 0?" "+String(Z):""}
`
    }
    var nq6 = "# no registered metrics";
    class P0B {
        _prefix;
        _appendTimestamp;
        _additionalAttributes;
        _withResourceConstantLabels;
        constructor(A, B = !1, Q) {
            if (A) this._prefix = A + "_";
            this._appendTimestamp = B, this._withResourceConstantLabels = Q
        }
        serialize(A) {
            let B = "";
            this._additionalAttributes = this._filterResourceConstantLabels(A.resource.attributes, this._withResourceConstantLabels);
            for (let Q of A.scopeMetrics) B += this._serializeScopeMetrics(Q);
            if (B === "") B += nq6;
            return this._serializeResource(A.resource) + B
        }
        _filterResourceConstantLabels(A, B) {
            if (B) {
                let Q = {};
                for (let [Z, D] of Object.entries(A))
                    if (Z.match(B)) Q[Z] = D;
                return Q
            }
            return
        }
        _serializeScopeMetrics(A) {
            let B = "";
            for (let Q of A.metrics) B += this._serializeMetricData(Q) + `
`;
            return B
        }
        _serializeMetricData(A) {
            let B = RV0(wS1(A.descriptor.name));
            if (this._prefix) B = `${this._prefix}${B}`;
            let Q = A.dataPointType;
            B = MV0(B, A);
            let Z = `# HELP ${B} ${wS1(A.descriptor.description||"description missing")}`,
                D = A.descriptor.unit ? `
# UNIT ${B} ${wS1(A.descriptor.unit)}` : "",
                G = `# TYPE ${B} ${iq6(A)}`,
                F = "";
            switch (Q) {
                case Um.DataPointType.SUM:
                case Um.DataPointType.GAUGE: {
                    F = A.dataPoints.map((I) => this._serializeSingularDataPoint(B, A, I)).join("");
                    break
                }
                case Um.DataPointType.HISTOGRAM: {
                    F = A.dataPoints.map((I) => this._serializeHistogramDataPoint(B, A, I)).join("");
                    break
                }
                default:
                    dq6.diag.error(`Unrecognizable DataPointType: ${Q} for metric "${B}"`)
            }
            return `${Z}${D}
${G}
${F}`.trim()
        }
        _serializeSingularDataPoint(A, B, Q) {
            let Z = "";
            A = MV0(A, B);
            let {
                value: D,
                attributes: G
            } = Q, F = O0B.hrTimeToMilliseconds(Q.endTime);
            return Z += US1(A, G, D, this._appendTimestamp ? F : void 0, this._additionalAttributes), Z
        }
        _serializeHistogramDataPoint(A, B, Q) {
            let Z = "";
            A = MV0(A, B);
            let {
                attributes: D,
                value: G
            } = Q, F = O0B.hrTimeToMilliseconds(Q.endTime);
            for (let J of ["count", "sum"]) {
                let X = G[J];
                if (X != null) Z += US1(A + "_" + J, D, X, this._appendTimestamp ? F : void 0, this._additionalAttributes)
            }
            let I = 0,
                Y = G.buckets.counts.entries(),
                W = !1;
            for (let [J, X] of Y) {
                I += X;
                let V = G.buckets.boundaries[J];
                if (V === void 0 && W) break;
                if (V === 1 / 0) W = !0;
                Z += US1(A + "_bucket", D, I, this._appendTimestamp ? F : void 0, Object.assign({}, this._additionalAttributes ?? {}, {
                    le: V === void 0 || V === 1 / 0 ? "+Inf" : String(V)
                }))
            }
            return Z
        }
        _serializeResource(A) {
            return `# HELP target_info Target metadata
# TYPE target_info gauge
${US1("target_info",A.attributes,1).trim()}
`
        }
    }
    S0B.PrometheusSerializer = P0B
});