var jL0 = E((iL3, FkB) => {
    var Md = q01(),
        zV8 = SL0(),
        EV8 = RD();
    FkB.exports = GkB;

    function GkB() {}
    GkB.prototype = {
        addEventListener: function A(B, Q, Z) {
            if (!Q) return;
            if (Z === void 0) Z = !1;
            if (!this._listeners) this._listeners = Object.create(null);
            if (!this._listeners[B]) this._listeners[B] = [];
            var D = this._listeners[B];
            for (var G = 0, F = D.length; G < F; G++) {
                var I = D[G];
                if (I.listener === Q && I.capture === Z) return
            }
            var Y = {
                listener: Q,
                capture: Z
            };
            if (typeof Q === "function") Y.f = Q;
            D.push(Y)
        },
        removeEventListener: function A(B, Q, Z) {
            if (Z === void 0) Z = !1;
            if (this._listeners) {
                var D = this._listeners[B];
                if (D)
                    for (var G = 0, F = D.length; G < F; G++) {
                        var I = D[G];
                        if (I.listener === Q && I.capture === Z) {
                            if (D.length === 1) this._listeners[B] = void 0;
                            else D.splice(G, 1);
                            return
                        }
                    }
            }
        },
        dispatchEvent: function A(B) {
            return this._dispatchEvent(B, !1)
        },
        _dispatchEvent: function A(B, Q) {
            if (typeof Q !== "boolean") Q = !1;

            function Z(W, J) {
                var {
                    type: X,
                    eventPhase: V
                } = J;
                if (J.currentTarget = W, V !== Md.CAPTURING_PHASE && W._handlers && W._handlers[X]) {
                    var K = W._handlers[X],
                        C;
                    if (typeof K === "function") C = K.call(J.currentTarget, J);
                    else {
                        var H = K.handleEvent;
                        if (typeof H !== "function") throw new TypeError("handleEvent property of event handler object isnot a function.");
                        C = H.call(K, J)
                    }
                    switch (J.type) {
                        case "mouseover":
                            if (C === !0) J.preventDefault();
                            break;
                        case "beforeunload":
                        default:
                            if (C === !1) J.preventDefault();
                            break
                    }
                }
                var z = W._listeners && W._listeners[X];
                if (!z) return;
                z = z.slice();
                for (var $ = 0, L = z.length; $ < L; $++) {
                    if (J._immediatePropagationStopped) return;
                    var N = z[$];
                    if (V === Md.CAPTURING_PHASE && !N.capture || V === Md.BUBBLING_PHASE && N.capture) continue;
                    if (N.f) N.f.call(J.currentTarget, J);
                    else {
                        var R = N.listener.handleEvent;
                        if (typeof R !== "function") throw new TypeError("handleEvent property of event listener object is not a function.");
                        R.call(N.listener, J)
                    }
                }
            }
            if (!B._initialized || B._dispatching) EV8.InvalidStateError();
            B.isTrusted = Q, B._dispatching = !0, B.target = this;
            var D = [];
            for (var G = this.parentNode; G; G = G.parentNode) D.push(G);
            B.eventPhase = Md.CAPTURING_PHASE;
            for (var F = D.length - 1; F >= 0; F--)
                if (Z(D[F], B), B._propagationStopped) break;
            if (!B._propagationStopped) B.eventPhase = Md.AT_TARGET, Z(this, B);
            if (B.bubbles && !B._propagationStopped) {
                B.eventPhase = Md.BUBBLING_PHASE;
                for (var I = 0, Y = D.length; I < Y; I++)
                    if (Z(D[I], B), B._propagationStopped) break
            }
            if (B._dispatching = !1, B.eventPhase = Md.AT_TARGET, B.currentTarget = null, Q && !B.defaultPrevented && B instanceof zV8) switch (B.type) {
                case "mousedown":
                    this._armed = {
                        x: B.clientX,
                        y: B.clientY,
                        t: B.timeStamp
                    };
                    break;
                case "mouseout":
                case "mouseover":
                    this._armed = null;
                    break;
                case "mouseup":
                    if (this._isClick(B)) this._doClick(B);
                    this._armed = null;
                    break
            }
            return !B.defaultPrevented
        },
        _isClick: function(A) {
            return this._armed !== null && A.type === "mouseup" && A.isTrusted && A.button === 0 && A.timeStamp - this._armed.t < 1000 && Math.abs(A.clientX - this._armed.x) < 10 && Math.abs(A.clientY - this._armed.Y) < 10
        },
        _doClick: function(A) {
            if (this._click_in_progress) return;
            this._click_in_progress = !0;
            var B = this;
            while (B && !B._post_click_activation_steps) B = B.parentNode;
            if (B && B._pre_click_activation_steps) B._pre_click_activation_steps();
            var Q = this.ownerDocument.createEvent("MouseEvent");
            Q.initMouseEvent("click", !0, !0, this.ownerDocument.defaultView, 1, A.screenX, A.screenY, A.clientX, A.clientY, A.ctrlKey, A.altKey, A.shiftKey, A.metaKey, A.button, null);
            var Z = this._dispatchEvent(Q, !0);
            if (B) {
                if (Z) {
                    if (B._post_click_activation_steps) B._post_click_activation_steps(Q)
                } else if (B._cancelled_activation_steps) B._cancelled_activation_steps()
            }
        },
        _setEventHandler: function A(B, Q) {
            if (!this._handlers) this._handlers = Object.create(null);
            this._handlers[B] = Q
        },
        _getEventHandler: function A(B) {
            return this._handlers && this._handlers[B] || null
        }
    }
});