var cl = E((Iu0) => {
    Object.defineProperty(Iu0, "__esModule", {
        value: !0
    });
    var Fu0 = uK(),
        zV9 = (A, B) => {
            let Q = (Z) => {
                if (Z.type === "pagehide" || Fu0.WINDOW.document.visibilityState === "hidden") {
                    if (A(Z), B) removeEventListener("visibilitychange", Q, !0), removeEventListener("pagehide", Q, !0)
                }
            };
            if (Fu0.WINDOW.document) addEventListener("visibilitychange", Q, !0), addEventListener("pagehide", Q, !0)
        };
    Iu0.onHidden = zV9
});