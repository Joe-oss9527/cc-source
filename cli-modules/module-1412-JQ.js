var JQ = E((a5) => {
    Object.defineProperty(a5, "__esModule", {
        value: !0
    });
    a5.trace = a5.propagation = a5.metrics = a5.diag = a5.context = a5.INVALID_SPAN_CONTEXT = a5.INVALID_TRACEID = a5.INVALID_SPANID = a5.isValidSpanId = a5.isValidTraceId = a5.isSpanContextValid = a5.createTraceState = a5.TraceFlags = a5.SpanStatusCode = a5.SpanKind = a5.SamplingDecision = a5.ProxyTracerProvider = a5.ProxyTracer = a5.defaultTextMapSetter = a5.defaultTextMapGetter = a5.ValueType = a5.createNoopMeter = a5.DiagLogLevel = a5.DiagConsoleLogger = a5.ROOT_CONTEXT = a5.createContextKey = a5.baggageEntryMetadataFromString = void 0;
    var Ve4 = QI0();
    Object.defineProperty(a5, "baggageEntryMetadataFromString", {
        enumerable: !0,
        get: function() {
            return Ve4.baggageEntryMetadataFromString
        }
    });
    var bP2 = J31();
    Object.defineProperty(a5, "createContextKey", {
        enumerable: !0,
        get: function() {
            return bP2.createContextKey
        }
    });
    Object.defineProperty(a5, "ROOT_CONTEXT", {
        enumerable: !0,
        get: function() {
            return bP2.ROOT_CONTEXT
        }
    });
    var Ke4 = kO2();
    Object.defineProperty(a5, "DiagConsoleLogger", {
        enumerable: !0,
        get: function() {
            return Ke4.DiagConsoleLogger
        }
    });
    var Ce4 = tO1();
    Object.defineProperty(a5, "DiagLogLevel", {
        enumerable: !0,
        get: function() {
            return Ce4.DiagLogLevel
        }
    });
    var He4 = VI0();
    Object.defineProperty(a5, "createNoopMeter", {
        enumerable: !0,
        get: function() {
            return He4.createNoopMeter
        }
    });
    var ze4 = lO2();
    Object.defineProperty(a5, "ValueType", {
        enumerable: !0,
        get: function() {
            return ze4.ValueType
        }
    });
    var fP2 = CI0();
    Object.defineProperty(a5, "defaultTextMapGetter", {
        enumerable: !0,
        get: function() {
            return fP2.defaultTextMapGetter
        }
    });
    Object.defineProperty(a5, "defaultTextMapSetter", {
        enumerable: !0,
        get: function() {
            return fP2.defaultTextMapSetter
        }
    });
    var Ee4 = OI0();
    Object.defineProperty(a5, "ProxyTracer", {
        enumerable: !0,
        get: function() {
            return Ee4.ProxyTracer
        }
    });
    var Ue4 = TI0();
    Object.defineProperty(a5, "ProxyTracerProvider", {
        enumerable: !0,
        get: function() {
            return Ue4.ProxyTracerProvider
        }
    });
    var we4 = yT2();
    Object.defineProperty(a5, "SamplingDecision", {
        enumerable: !0,
        get: function() {
            return we4.SamplingDecision
        }
    });
    var $e4 = _T2();
    Object.defineProperty(a5, "SpanKind", {
        enumerable: !0,
        get: function() {
            return $e4.SpanKind
        }
    });
    var qe4 = vT2();
    Object.defineProperty(a5, "SpanStatusCode", {
        enumerable: !0,
        get: function() {
            return qe4.SpanStatusCode
        }
    });
    var Ne4 = wI0();
    Object.defineProperty(a5, "TraceFlags", {
        enumerable: !0,
        get: function() {
            return Ne4.TraceFlags
        }
    });
    var Le4 = aT2();
    Object.defineProperty(a5, "createTraceState", {
        enumerable: !0,
        get: function() {
            return Le4.createTraceState
        }
    });
    var lI0 = ZT1();
    Object.defineProperty(a5, "isSpanContextValid", {
        enumerable: !0,
        get: function() {
            return lI0.isSpanContextValid
        }
    });
    Object.defineProperty(a5, "isValidTraceId", {
        enumerable: !0,
        get: function() {
            return lI0.isValidTraceId
        }
    });
    Object.defineProperty(a5, "isValidSpanId", {
        enumerable: !0,
        get: function() {
            return lI0.isValidSpanId
        }
    });
    var pI0 = BT1();
    Object.defineProperty(a5, "INVALID_SPANID", {
        enumerable: !0,
        get: function() {
            return pI0.INVALID_SPANID
        }
    });
    Object.defineProperty(a5, "INVALID_TRACEID", {
        enumerable: !0,
        get: function() {
            return pI0.INVALID_TRACEID
        }
    });
    Object.defineProperty(a5, "INVALID_SPAN_CONTEXT", {
        enumerable: !0,
        get: function() {
            return pI0.INVALID_SPAN_CONTEXT
        }
    });
    var hP2 = oT2();
    Object.defineProperty(a5, "context", {
        enumerable: !0,
        get: function() {
            return hP2.context
        }
    });
    var gP2 = AP2();
    Object.defineProperty(a5, "diag", {
        enumerable: !0,
        get: function() {
            return gP2.diag
        }
    });
    var uP2 = JP2();
    Object.defineProperty(a5, "metrics", {
        enumerable: !0,
        get: function() {
            return uP2.metrics
        }
    });
    var mP2 = OP2();
    Object.defineProperty(a5, "propagation", {
        enumerable: !0,
        get: function() {
            return mP2.propagation
        }
    });
    var dP2 = vP2();
    Object.defineProperty(a5, "trace", {
        enumerable: !0,
        get: function() {
            return dP2.trace
        }
    });
    a5.default = {
        context: hP2.context,
        diag: gP2.diag,
        metrics: uP2.metrics,
        propagation: mP2.propagation,
        trace: dP2.trace
    }
});