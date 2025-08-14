var BT1 = E((BT2) => {
    Object.defineProperty(BT2, "__esModule", {
        value: !0
    });
    BT2.INVALID_SPAN_CONTEXT = BT2.INVALID_TRACEID = BT2.INVALID_SPANID = void 0;
    var Qt4 = wI0();
    BT2.INVALID_SPANID = "0000000000000000";
    BT2.INVALID_TRACEID = "00000000000000000000000000000000";
    BT2.INVALID_SPAN_CONTEXT = {
        traceId: BT2.INVALID_TRACEID,
        spanId: BT2.INVALID_SPANID,
        traceFlags: Qt4.TraceFlags.NONE
    }
});