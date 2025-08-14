var dV1 = E((Ar0) => {
    Object.defineProperty(Ar0, "__esModule", {
        value: !0
    });
    Ar0._notifyVisibilityChanged = Ar0._subscribeToVisiblityChanged = Ar0._isUnloading = Ar0._isCurrentlyVisible = void 0;
    var uV1 = Ih(),
        mV1 = "foreground",
        ki1 = "background",
        es0 = [],
        yi1 = mV1,
        _i1 = !1,
        oy9 = () => {
            return yi1 === mV1
        };
    Ar0._isCurrentlyVisible = oy9;
    var ty9 = () => _i1;
    Ar0._isUnloading = ty9;
    var ey9 = (A) => {
        es0.unshift(A)
    };
    Ar0._subscribeToVisiblityChanged = ey9;
    var Ak9 = (A) => {
        if (A === yi1) return;
        yi1 = A, es0.forEach((B) => B(A))
    };
    Ar0._notifyVisibilityChanged = Ak9;
    uV1._addWindowEventListenerSafe("focus", () => {
        _i1 = !1, Ar0._notifyVisibilityChanged(mV1)
    });
    uV1._addWindowEventListenerSafe("blur", () => Ar0._notifyVisibilityChanged(ki1));
    uV1._addWindowEventListenerSafe("beforeunload", () => {
        _i1 = !0, Ar0._notifyVisibilityChanged(ki1)
    });
    uV1._addDocumentEventListenerSafe("visibilitychange", () => {
        Ar0._notifyVisibilityChanged(document.visibilityState === "visible" ? mV1 : ki1)
    })
});