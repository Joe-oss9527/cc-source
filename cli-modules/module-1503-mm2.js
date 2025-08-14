var mm2 = E((gm2) => {
    Object.defineProperty(gm2, "__esModule", {
        value: !0
    });
    gm2.hostDetector = void 0;
    var lY0 = wP(),
        fm2 = W1("os"),
        eD6 = xm2(),
        AG6 = cY0();
    class hm2 {
        detect(A) {
            return {
                attributes: {
                    [lY0.SEMRESATTRS_HOST_NAME]: fm2.hostname(),
                    [lY0.SEMRESATTRS_HOST_ARCH]: AG6.normalizeArch(fm2.arch()),
                    [lY0.SEMRESATTRS_HOST_ID]: eD6.getMachineId()
                }
            }
        }
    }
    gm2.hostDetector = new hm2
});