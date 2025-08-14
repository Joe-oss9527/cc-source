var KB0 = E((AfA) => {
    Object.defineProperty(AfA, "__esModule", {
        value: !0
    });
    AfA.scheduled = void 0;
    var edQ = hbA(),
        AcQ = mbA(),
        BcQ = lbA(),
        QcQ = XB0(),
        ZcQ = VB0(),
        DcQ = ZB0(),
        GcQ = QB0(),
        FcQ = A$1(),
        IcQ = IB0(),
        YcQ = DB0(),
        WcQ = GB0(),
        JcQ = B$1(),
        XcQ = ebA();

    function VcQ(A, B) {
        if (A != null) {
            if (DcQ.isInteropObservable(A)) return edQ.scheduleObservable(A, B);
            if (FcQ.isArrayLike(A)) return BcQ.scheduleArray(A, B);
            if (GcQ.isPromise(A)) return AcQ.schedulePromise(A, B);
            if (YcQ.isAsyncIterable(A)) return ZcQ.scheduleAsyncIterable(A, B);
            if (IcQ.isIterable(A)) return QcQ.scheduleIterable(A, B);
            if (JcQ.isReadableStreamLike(A)) return XcQ.scheduleReadableStreamLike(A, B)
        }
        throw WcQ.createInvalidObservableTypeError(A)
    }
    AfA.scheduled = VcQ
});