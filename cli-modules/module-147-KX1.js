var KX1 = E((Ju0) => {
    Object.defineProperty(Ju0, "__esModule", {
        value: !0
    });
    var XX1 = uK(),
        MV9 = cl(),
        VX1 = -1,
        RV9 = () => {
            if (XX1.WINDOW.document && XX1.WINDOW.document.visibilityState) VX1 = XX1.WINDOW.document.visibilityState === "hidden" && !XX1.WINDOW.document.prerendering ? 0 : 1 / 0
        },
        OV9 = () => {
            MV9.onHidden(({
                timeStamp: A
            }) => {
                VX1 = A
            }, !0)
        },
        TV9 = () => {
            if (VX1 < 0) RV9(), OV9();
            return {
                get firstHiddenTime() {
                    return VX1
                }
            }
        };
    Ju0.getVisibilityWatcher = TV9
});