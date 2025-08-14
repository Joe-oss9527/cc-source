var G7 = E((nn2) => {
    var iW0, nW0, aW0, sW0;
    Object.defineProperty(nn2, "__esModule", {
        value: !0
    });
    nn2.log = nn2.setLoggerVerbosity = nn2.setLogger = nn2.getLogger = void 0;
    nn2.trace = SJ6;
    nn2.isTracerEnabled = in2;
    var Fx = b6(),
        wJ6 = W1("process"),
        $J6 = pW0().version,
        qJ6 = {
            error: (A, ...B) => {
                console.error("E " + A, ...B)
            },
            info: (A, ...B) => {
                console.error("I " + A, ...B)
            },
            debug: (A, ...B) => {
                console.error("D " + A, ...B)
            }
        },
        Gm = qJ6,
        zt = Fx.LogVerbosity.ERROR,
        NJ6 = (nW0 = (iW0 = process.env.GRPC_NODE_VERBOSITY) !== null && iW0 !== void 0 ? iW0 : process.env.GRPC_VERBOSITY) !== null && nW0 !== void 0 ? nW0 : "";
    switch (NJ6.toUpperCase()) {
        case "DEBUG":
            zt = Fx.LogVerbosity.DEBUG;
            break;
        case "INFO":
            zt = Fx.LogVerbosity.INFO;
            break;
        case "ERROR":
            zt = Fx.LogVerbosity.ERROR;
            break;
        case "NONE":
            zt = Fx.LogVerbosity.NONE;
            break;
        default:
    }
    var LJ6 = () => {
        return Gm
    };
    nn2.getLogger = LJ6;
    var MJ6 = (A) => {
        Gm = A
    };
    nn2.setLogger = MJ6;
    var RJ6 = (A) => {
        zt = A
    };
    nn2.setLoggerVerbosity = RJ6;
    var OJ6 = (A, ...B) => {
        let Q;
        if (A >= zt) {
            switch (A) {
                case Fx.LogVerbosity.DEBUG:
                    Q = Gm.debug;
                    break;
                case Fx.LogVerbosity.INFO:
                    Q = Gm.info;
                    break;
                case Fx.LogVerbosity.ERROR:
                    Q = Gm.error;
                    break
            }
            if (!Q) Q = Gm.error;
            if (Q) Q.bind(Gm)(...B)
        }
    };
    nn2.log = OJ6;
    var TJ6 = (sW0 = (aW0 = process.env.GRPC_NODE_TRACE) !== null && aW0 !== void 0 ? aW0 : process.env.GRPC_TRACE) !== null && sW0 !== void 0 ? sW0 : "",
        rW0 = new Set,
        pn2 = new Set;
    for (let A of TJ6.split(","))
        if (A.startsWith("-")) pn2.add(A.substring(1));
        else rW0.add(A);
    var PJ6 = rW0.has("all");

    function SJ6(A, B, Q) {
        if (in2(B)) nn2.log(A, new Date().toISOString() + " | v" + $J6 + " " + wJ6.pid + " | " + B + " | " + Q)
    }

    function in2(A) {
        return !pn2.has(A) && (PJ6 || rW0.has(A))
    }
});