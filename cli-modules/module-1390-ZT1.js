var ZT1 = E((CT2) => {
    Object.defineProperty(CT2, "__esModule", {
        value: !0
    });
    CT2.wrapSpanContext = CT2.isSpanContextValid = CT2.isValidSpanId = CT2.isValidTraceId = void 0;
    var XT2 = BT1(),
        zt4 = QT1(),
        Et4 = /^([0-9a-f]{32})$/i,
        Ut4 = /^[0-9a-f]{16}$/i;

    function VT2(A) {
        return Et4.test(A) && A !== XT2.INVALID_TRACEID
    }
    CT2.isValidTraceId = VT2;

    function KT2(A) {
        return Ut4.test(A) && A !== XT2.INVALID_SPANID
    }
    CT2.isValidSpanId = KT2;

    function wt4(A) {
        return VT2(A.traceId) && KT2(A.spanId)
    }
    CT2.isSpanContextValid = wt4;

    function $t4(A) {
        return new zt4.NonRecordingSpan(A)
    }
    CT2.wrapSpanContext = $t4
});