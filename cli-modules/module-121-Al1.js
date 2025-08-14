var Al1 = E((hh0) => {
    Object.defineProperty(hh0, "__esModule", {
        value: !0
    });
    var xh0 = EA(),
        vh0 = KO(),
        FY9 = "cause",
        IY9 = 5,
        bh0 = "LinkedErrors",
        YY9 = (A = {}) => {
            let B = A.limit || IY9,
                Q = A.key || FY9;
            return {
                name: bh0,
                setupOnce() {},
                preprocessEvent(Z, D, G) {
                    let F = G.getOptions();
                    xh0.applyAggregateErrorsToEvent(xh0.exceptionFromError, F.stackParser, F.maxValueLength, Q, B, Z, D)
                }
            }
        },
        fh0 = vh0.defineIntegration(YY9),
        WY9 = vh0.convertIntegrationFnToClass(bh0, fh0);
    hh0.LinkedErrors = WY9;
    hh0.linkedErrorsIntegration = fh0
});