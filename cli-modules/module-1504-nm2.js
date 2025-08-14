var nm2 = E((pm2) => {
    Object.defineProperty(pm2, "__esModule", {
        value: !0
    });
    pm2.osDetector = void 0;
    var dm2 = wP(),
        cm2 = W1("os"),
        BG6 = cY0();
    class lm2 {
        detect(A) {
            return {
                attributes: {
                    [dm2.SEMRESATTRS_OS_TYPE]: BG6.normalizeType(cm2.platform()),
                    [dm2.SEMRESATTRS_OS_VERSION]: cm2.release()
                }
            }
        }
    }
    pm2.osDetector = new lm2
});