var p12 = E((zH5, us) => {
    var zZ = global.process,
        ug = function(A) {
            return A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function"
        };
    if (!ug(zZ)) us.exports = function() {
        return function() {}
    };
    else {
        if (c40 = W1("assert"), mg = l12(), l40 = /^win/i.test(zZ.platform), gs = W1("events"), typeof gs !== "function") gs = gs.EventEmitter;
        if (zZ.__signal_exit_emitter__) SF = zZ.__signal_exit_emitter__;
        else SF = zZ.__signal_exit_emitter__ = new gs, SF.count = 0, SF.emitted = {};
        if (!SF.infinite) SF.setMaxListeners(1 / 0), SF.infinite = !0;
        us.exports = function(A, B) {
            if (!ug(global.process)) return function() {};
            if (c40.equal(typeof A, "function", "a callback must be provided for exit handler"), dg === !1) uq1();
            var Q = "exit";
            if (B && B.alwaysLast) Q = "afterexit";
            var Z = function() {
                if (SF.removeListener(Q, A), SF.listeners("exit").length === 0 && SF.listeners("afterexit").length === 0) e61()
            };
            return SF.on(Q, A), Z
        }, e61 = function A() {
            if (!dg || !ug(global.process)) return;
            dg = !1, mg.forEach(function(B) {
                try {
                    zZ.removeListener(B, A81[B])
                } catch (Q) {}
            }), zZ.emit = B81, zZ.reallyExit = mq1, SF.count -= 1
        }, us.exports.unload = e61, Q_ = function A(B, Q, Z) {
            if (SF.emitted[B]) return;
            SF.emitted[B] = !0, SF.emit(B, Q, Z)
        }, A81 = {}, mg.forEach(function(A) {
            A81[A] = function B() {
                if (!ug(global.process)) return;
                var Q = zZ.listeners(A);
                if (Q.length === SF.count) {
                    if (e61(), Q_("exit", null, A), Q_("afterexit", null, A), l40 && A === "SIGHUP") A = "SIGINT";
                    zZ.kill(zZ.pid, A)
                }
            }
        }), us.exports.signals = function() {
            return mg
        }, dg = !1, uq1 = function A() {
            if (dg || !ug(global.process)) return;
            dg = !0, SF.count += 1, mg = mg.filter(function(B) {
                try {
                    return zZ.on(B, A81[B]), !0
                } catch (Q) {
                    return !1
                }
            }), zZ.emit = i40, zZ.reallyExit = p40
        }, us.exports.load = uq1, mq1 = zZ.reallyExit, p40 = function A(B) {
            if (!ug(global.process)) return;
            zZ.exitCode = B || 0, Q_("exit", zZ.exitCode, null), Q_("afterexit", zZ.exitCode, null), mq1.call(zZ, zZ.exitCode)
        }, B81 = zZ.emit, i40 = function A(B, Q) {
            if (B === "exit" && ug(global.process)) {
                if (Q !== void 0) zZ.exitCode = Q;
                var Z = B81.apply(this, arguments);
                return Q_("exit", zZ.exitCode, null), Q_("afterexit", zZ.exitCode, null), Z
            } else return B81.apply(this, arguments)
        }
    }
    var c40, mg, l40, gs, SF, e61, Q_, A81, dg, uq1, mq1, p40, B81, i40
});