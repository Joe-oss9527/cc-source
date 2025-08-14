var ThB = E((fj3, OhB) => {
    var u6 = j4();
    j8();
    OhB.exports = u6.log = u6.log || {};
    u6.log.levels = ["none", "error", "warning", "info", "debug", "verbose", "max"];
    var xh1 = {},
        KO0 = [],
        YI1 = null;
    u6.log.LEVEL_LOCKED = 2;
    u6.log.NO_LEVEL_CHECK = 4;
    u6.log.INTERPOLATE = 8;
    for (wU = 0; wU < u6.log.levels.length; ++wU) kh1 = u6.log.levels[wU], xh1[kh1] = {
        index: wU,
        name: kh1.toUpperCase()
    };
    var kh1, wU;
    u6.log.logMessage = function(A) {
        var B = xh1[A.level].index;
        for (var Q = 0; Q < KO0.length; ++Q) {
            var Z = KO0[Q];
            if (Z.flags & u6.log.NO_LEVEL_CHECK) Z.f(A);
            else {
                var D = xh1[Z.level].index;
                if (B <= D) Z.f(Z, A)
            }
        }
    };
    u6.log.prepareStandard = function(A) {
        if (!("standard" in A)) A.standard = xh1[A.level].name + " [" + A.category + "] " + A.message
    };
    u6.log.prepareFull = function(A) {
        if (!("full" in A)) {
            var B = [A.message];
            B = B.concat([]), A.full = u6.util.format.apply(this, B)
        }
    };
    u6.log.prepareStandardFull = function(A) {
        if (!("standardFull" in A)) u6.log.prepareStandard(A), A.standardFull = A.standard
    };
    _h1 = ["error", "warning", "info", "debug", "verbose"];
    for (wU = 0; wU < _h1.length; ++wU)(function(B) {
        u6.log[B] = function(Q, Z) {
            var D = Array.prototype.slice.call(arguments).slice(2),
                G = {
                    timestamp: new Date,
                    level: B,
                    category: Q,
                    message: Z,
                    arguments: D
                };
            u6.log.logMessage(G)
        }
    })(_h1[wU]);
    var _h1, wU;
    u6.log.makeLogger = function(A) {
        var B = {
            flags: 0,
            f: A
        };
        return u6.log.setLevel(B, "none"), B
    };
    u6.log.setLevel = function(A, B) {
        var Q = !1;
        if (A && !(A.flags & u6.log.LEVEL_LOCKED))
            for (var Z = 0; Z < u6.log.levels.length; ++Z) {
                var D = u6.log.levels[Z];
                if (B == D) {
                    A.level = B, Q = !0;
                    break
                }
            }
        return Q
    };
    u6.log.lock = function(A, B) {
        if (typeof B === "undefined" || B) A.flags |= u6.log.LEVEL_LOCKED;
        else A.flags &= ~u6.log.LEVEL_LOCKED
    };
    u6.log.addLogger = function(A) {
        KO0.push(A)
    };
    if (typeof console !== "undefined" && "log" in console) {
        if (console.error && console.warn && console.info && console.debug) CO0 = {
            error: console.error,
            warning: console.warn,
            info: console.info,
            debug: console.debug,
            verbose: console.debug
        }, AA1 = function(A, B) {
            u6.log.prepareStandard(B);
            var Q = CO0[B.level],
                Z = [B.standard];
            Z = Z.concat(B.arguments.slice()), Q.apply(console, Z)
        }, cd = u6.log.makeLogger(AA1);
        else AA1 = function(B, Q) {
            u6.log.prepareStandardFull(Q), console.log(Q.standardFull)
        }, cd = u6.log.makeLogger(AA1);
        u6.log.setLevel(cd, "debug"), u6.log.addLogger(cd), YI1 = cd
    } else console = {
        log: function() {}
    };
    var cd, CO0, AA1;
    if (YI1 !== null && typeof window !== "undefined" && window.location) {
        if (e01 = new URL(window.location.href).searchParams, e01.has("console.level")) u6.log.setLevel(YI1, e01.get("console.level").slice(-1)[0]);
        if (e01.has("console.lock")) {
            if (HO0 = e01.get("console.lock").slice(-1)[0], HO0 == "true") u6.log.lock(YI1)
        }
    }
    var e01, HO0;
    u6.log.consoleLogger = YI1
});