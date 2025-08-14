var Xh0 = E((Jh0) => {
    Object.defineProperty(Jh0, "__esModule", {
        value: !0
    });
    var rc1 = EA(),
        Yh0 = new Map,
        Ih0 = new Set;

    function qI9(A) {
        if (!rc1.GLOBAL_OBJ._sentryModuleMetadata) return;
        for (let B of Object.keys(rc1.GLOBAL_OBJ._sentryModuleMetadata)) {
            let Q = rc1.GLOBAL_OBJ._sentryModuleMetadata[B];
            if (Ih0.has(B)) continue;
            Ih0.add(B);
            let Z = A(B);
            for (let D of Z.reverse())
                if (D.filename) {
                    Yh0.set(D.filename, Q);
                    break
                }
        }
    }

    function Wh0(A, B) {
        return qI9(A), Yh0.get(B)
    }

    function NI9(A, B) {
        try {
            B.exception.values.forEach((Q) => {
                if (!Q.stacktrace) return;
                for (let Z of Q.stacktrace.frames || []) {
                    if (!Z.filename) continue;
                    let D = Wh0(A, Z.filename);
                    if (D) Z.module_metadata = D
                }
            })
        } catch (Q) {}
    }

    function LI9(A) {
        try {
            A.exception.values.forEach((B) => {
                if (!B.stacktrace) return;
                for (let Q of B.stacktrace.frames || []) delete Q.module_metadata
            })
        } catch (B) {}
    }
    Jh0.addMetadataToStackFrames = NI9;
    Jh0.getMetadataForUrl = Wh0;
    Jh0.stripMetadataFromStackFrames = LI9
});