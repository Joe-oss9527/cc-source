var Ym2 = E((Fm2) => {
    Object.defineProperty(Fm2, "__esModule", {
        value: !0
    });
    Fm2.detectResources = void 0;
    var dY0 = JQ(),
        mY0 = uY0(),
        SD6 = (A = {}) => {
            let B = (A.detectors || []).map((Q) => {
                try {
                    let Z = mY0.resourceFromDetectedResource(Q.detect(A));
                    return dY0.diag.debug(`${Q.constructor.name} found resource.`, Z), Z
                } catch (Z) {
                    return dY0.diag.debug(`${Q.constructor.name} failed: ${Z.message}`), mY0.emptyResource()
                }
            });
            return jD6(B), B.reduce((Q, Z) => Q.merge(Z), mY0.emptyResource())
        };
    Fm2.detectResources = SD6;
    var jD6 = (A) => {
        A.forEach((B) => {
            if (Object.keys(B.attributes).length > 0) {
                let Q = JSON.stringify(B.attributes, null, 4);
                dY0.diag.verbose(Q)
            }
        })
    }
});