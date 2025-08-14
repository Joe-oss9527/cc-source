var hW = E((Ms0) => {
    Object.defineProperty(Ms0, "__esModule", {
        value: !0
    });
    Ms0.Log = Ms0.LogLevel = void 0;
    var Dy9 = " DEBUG ",
        Gy9 = "  INFO ",
        Fy9 = "  WARN ",
        Iy9 = " ERROR ";

    function PV1(A) {
        return A.unshift("[Statsig]"), A
    }
    Ms0.LogLevel = {
        None: 0,
        Error: 1,
        Warn: 2,
        Info: 3,
        Debug: 4
    };
    class Gh {
        static info(...A) {
            if (Gh.level >= Ms0.LogLevel.Info) console.info(Gy9, ...PV1(A))
        }
        static debug(...A) {
            if (Gh.level >= Ms0.LogLevel.Debug) console.debug(Dy9, ...PV1(A))
        }
        static warn(...A) {
            if (Gh.level >= Ms0.LogLevel.Warn) console.warn(Fy9, ...PV1(A))
        }
        static error(...A) {
            if (Gh.level >= Ms0.LogLevel.Error) console.error(Iy9, ...PV1(A))
        }
    }
    Ms0.Log = Gh;
    Gh.level = Ms0.LogLevel.Warn
});