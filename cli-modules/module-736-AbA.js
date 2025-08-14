var AbA = E((qk) => {
    var tvA = qk && qk.__extends || function() {
        var A = function(B, Q) {
            return A = Object.setPrototypeOf || {
                __proto__: []
            }
            instanceof Array && function(Z, D) {
                Z.__proto__ = D
            } || function(Z, D) {
                for (var G in D)
                    if (Object.prototype.hasOwnProperty.call(D, G)) Z[G] = D[G]
            }, A(B, Q)
        };
        return function(B, Q) {
            if (typeof Q !== "function" && Q !== null) throw new TypeError("Class extends value " + String(Q) + " is not a constructor or null");
            A(B, Q);

            function Z() {
                this.constructor = B
            }
            B.prototype = Q === null ? Object.create(Q) : (Z.prototype = Q.prototype, new Z)
        }
    }();
    Object.defineProperty(qk, "__esModule", {
        value: !0
    });
    qk.VirtualAction = qk.VirtualTimeScheduler = void 0;
    var bmQ = La(),
        fmQ = YC(),
        hmQ = Oa(),
        gmQ = function(A) {
            tvA(B, A);

            function B(Q, Z) {
                if (Q === void 0) Q = evA;
                if (Z === void 0) Z = 1 / 0;
                var D = A.call(this, Q, function() {
                    return D.frame
                }) || this;
                return D.maxFrames = Z, D.frame = 0, D.index = -1, D
            }
            return B.prototype.flush = function() {
                var Q = this,
                    Z = Q.actions,
                    D = Q.maxFrames,
                    G, F;
                while ((F = Z[0]) && F.delay <= D)
                    if (Z.shift(), this.frame = F.delay, G = F.execute(F.state, F.delay)) break;
                if (G) {
                    while (F = Z.shift()) F.unsubscribe();
                    throw G
                }
            }, B.frameTimeFactor = 10, B
        }(hmQ.AsyncScheduler);
    qk.VirtualTimeScheduler = gmQ;
    var evA = function(A) {
        tvA(B, A);

        function B(Q, Z, D) {
            if (D === void 0) D = Q.index += 1;
            var G = A.call(this, Q, Z) || this;
            return G.scheduler = Q, G.work = Z, G.index = D, G.active = !0, G.index = Q.index = D, G
        }
        return B.prototype.schedule = function(Q, Z) {
            if (Z === void 0) Z = 0;
            if (Number.isFinite(Z)) {
                if (!this.id) return A.prototype.schedule.call(this, Q, Z);
                this.active = !1;
                var D = new B(this.scheduler, this.work);
                return this.add(D), D.schedule(Q, Z)
            } else return fmQ.Subscription.EMPTY
        }, B.prototype.requestAsyncId = function(Q, Z, D) {
            if (D === void 0) D = 0;
            this.delay = Q.frame + D;
            var G = Q.actions;
            return G.push(this), G.sort(B.sortActions), 1
        }, B.prototype.recycleAsyncId = function(Q, Z, D) {
            if (D === void 0) D = 0;
            return
        }, B.prototype._execute = function(Q, Z) {
            if (this.active === !0) return A.prototype._execute.call(this, Q, Z)
        }, B.sortActions = function(Q, Z) {
            if (Q.delay === Z.delay)
                if (Q.index === Z.index) return 0;
                else if (Q.index > Z.index) return 1;
            else return -1;
            else if (Q.delay > Z.delay) return 1;
            else return -1
        }, B
    }(bmQ.AsyncAction);
    qk.VirtualAction = evA
});