var rm0 = E((sm0) => {
    Object.defineProperty(sm0, "__esModule", {
        value: !0
    });
    var kz9 = gf(),
        _z9 = im0(),
        xz9 = am0();

    function vz9() {
        if (kz9.NODE_VERSION.major >= 14) xz9.setHooksAsyncContextStrategy();
        else _z9.setDomainAsyncContextStrategy()
    }
    sm0.setNodeAsyncContextStrategy = vz9
});