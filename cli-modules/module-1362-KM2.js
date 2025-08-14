var KM2 = E((QT5, co) => {
    var OZ = global.process,
        Su = function(A) {
            return A && typeof A === "object" && typeof A.removeListener === "function" && typeof A.emit === "function" && typeof A.reallyExit === "function" && typeof A.listeners === "function" && typeof A.kill === "function" && typeof A.pid === "number" && typeof A.on === "function"
        };
    if (!Su(OZ)) co.exports = function() {
        return function() {}
    };
    else {
        if (SF0 = W1("assert"), ju = VM2(), jF0 = /^win/i.test(OZ.platform), mo = W1("events"), typeof mo !== "function") mo = mo.EventEmitter;
        if (OZ.__signal_exit_emitter__) yF = OZ.__signal_exit_emitter__;
        else yF = OZ.__signal_exit_emitter__ = new mo, yF.count = 0, yF.emitted = {};
        if (!yF.infinite) yF.setMaxListeners(1 / 0), yF.infinite = !0;
        co.exports = function(A, B) {
            if (!Su(global.process)) return function() {};
            if (SF0.equal(typeof A, "function", "a callback must be provided for exit handler"), yu === !1) PO1();
            var Q = "exit";
            if (B && B.alwaysLast) Q = "afterexit";
            var Z = function() {
                if (yF.removeListener(Q, A), yF.listeners("exit").length === 0 && yF.listeners("afterexit").length === 0) e51()
            };
            return yF.on(Q, A), Z
        }, e51 = function A() {
            if (!yu || !Su(global.process)) return;
            yu = !1, ju.forEach(function(B) {
                try {
                    OZ.removeListener(B, A31[B])
                } catch (Q) {}
            }), OZ.emit = B31, OZ.reallyExit = SO1, yF.count -= 1
        }, co.exports.unload = e51, l_ = function A(B, Q, Z) {
            if (yF.emitted[B]) return;
            yF.emitted[B] = !0, yF.emit(B, Q, Z)
        }, A31 = {}, ju.forEach(function(A) {
            A31[A] = function B() {
                if (!Su(global.process)) return;
                var Q = OZ.listeners(A);
                if (Q.length === yF.count) {
                    if (e51(), l_("exit", null, A), l_("afterexit", null, A), jF0 && A === "SIGHUP") A = "SIGINT";
                    OZ.kill(OZ.pid, A)
                }
            }
        }), co.exports.signals = function() {
            return ju
        }, yu = !1, PO1 = function A() {
            if (yu || !Su(global.process)) return;
            yu = !0, yF.count += 1, ju = ju.filter(function(B) {
                try {
                    return OZ.on(B, A31[B]), !0
                } catch (Q) {
                    return !1
                }
            }), OZ.emit = kF0, OZ.reallyExit = yF0
        }, co.exports.load = PO1, SO1 = OZ.reallyExit, yF0 = function A(B) {
            if (!Su(global.process)) return;
            OZ.exitCode = B || 0, l_("exit", OZ.exitCode, null), l_("afterexit", OZ.exitCode, null), SO1.call(OZ, OZ.exitCode)
        }, B31 = OZ.emit, kF0 = function A(B, Q) {
            if (B === "exit" && Su(global.process)) {
                if (Q !== void 0) OZ.exitCode = Q;
                var Z = B31.apply(this, arguments);
                return l_("exit", OZ.exitCode, null), l_("afterexit", OZ.exitCode, null), Z
            } else return B31.apply(this, arguments)
        }
    }
    var SF0, ju, jF0, mo, yF, e51, l_, A31, yu, PO1, SO1, yF0, B31, kF0
});